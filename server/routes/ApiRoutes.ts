import { Router, Request, Response } from 'express';
import { DatabaseManager } from '../database/DatabaseManager';
import { WebSocketManager } from '../websocket/WebSocketManager';
import { logger } from '../utils/logger';

export interface ApiResponse {
    success: boolean;
    data?: any;
    pagination?: {
        limit: number;
        offset: number;
        total: number;
    };
}

export interface ErrorResponse {
    success: false;
    error: {
        message: string;
        details?: string;
        timestamp: string;
    };
}

export class ApiRoutes {
    private router: Router;
    private dbManager: DatabaseManager;
    private wsManager: WebSocketManager;

    constructor(dbManager: DatabaseManager, wsManager: WebSocketManager) {
        this.router = Router();
        this.dbManager = dbManager;
        this.wsManager = wsManager;
        this.setupRoutes();
    }

    private setupRoutes(): void {
        // Overview endpoints
        this.router.get('/overview', this.getOverview.bind(this));
        this.router.get('/dashboard-stats', this.getDashboardStats.bind(this));

        // Test sessions endpoints
        this.router.get('/sessions', this.getTestSessions.bind(this));
        this.router.get('/sessions/:id', this.getTestSessionById.bind(this));
        this.router.get('/sessions/:id/steps', this.getTestSteps.bind(this));

        // Test suites endpoints
        this.router.get('/suites', this.getTestSuites.bind(this));
        this.router.get('/suites/:name', this.getTestSuiteDetails.bind(this));

        // Memory analysis endpoints
        this.router.get('/memory', this.getMemoryData.bind(this));
        this.router.get('/memory/session/:sessionId', this.getSessionMemoryData.bind(this));

        // Test queue endpoints
        this.router.get('/queue', this.getTestQueue.bind(this));
        this.router.put('/queue/:id', this.updateQueueItem.bind(this));

        // Fragment analysis endpoints
        this.router.get('/fragments', this.getFragmentAnalysis.bind(this));

        // Device matrix endpoints
        this.router.get('/devices', this.getDeviceMatrix.bind(this));

        // Real-time data endpoints
        this.router.get('/realtime/active', this.getActiveTests.bind(this));
        this.router.get('/realtime/alerts', this.getRecentAlerts.bind(this));
    }

    getRouter(): Router {
        return this.router;
    }

    // Overview and Dashboard Stats
    private async getOverview(req: Request, res: Response): Promise<void> {
        try {
            const filters = this.extractFilters(req.query);

            const [suiteOverview, deviceMatrix, activeTests, recentAlerts] = await Promise.all([
                this.dbManager.getSuiteOverview(filters),
                this.dbManager.getDeviceMatrix(),
                this.dbManager.getActiveTestSessions(),
                this.dbManager.getRecentAlerts(60)
            ]);

            const response: ApiResponse = {
                success: true,
                data: {
                    suiteOverview,
                    deviceMatrix,
                    activeTests,
                    recentAlerts,
                    timestamp: new Date().toISOString()
                }
            };

            res.json(response);
        } catch (error) {
            this.handleError(res, error, 'Failed to get overview data');
        }
    }

    private async getDashboardStats(req: Request, res: Response): Promise<void> {
        try {
            const filters = this.extractFilters(req.query);

            const sessions = await this.dbManager.getTestSessions(filters);

            const stats = {
                totalTests: sessions.length,
                passCount: sessions.filter(s => s.status === 'pass').length,
                failCount: sessions.filter(s => s.status === 'fail').length,
                runningCount: sessions.filter(s => s.status === 'running').length,
                avgDuration: sessions.reduce((sum, s) => sum + (s.duration || 0), 0) / sessions.length || 0,
                platforms: [...new Set(sessions.map(s => s.platform))],
                environments: [...new Set(sessions.map(s => s.environment))],
                lastUpdated: new Date().toISOString()
            };

            const response: ApiResponse = {
                success: true,
                data: stats
            };

            res.json(response);
        } catch (error) {
            this.handleError(res, error, 'Failed to get dashboard stats');
        }
    }

    // Test Sessions
    private async getTestSessions(req: Request, res: Response): Promise<void> {
        try {
            const filters = this.extractFilters(req.query);
            const pagination = this.extractPagination(req.query);

            const sessions = await this.dbManager.getTestSessions({
                ...filters,
                ...pagination
            });

            const response: ApiResponse = {
                success: true,
                data: sessions,
                pagination: {
                    limit: pagination.limit || 50,
                    offset: pagination.offset || 0,
                    total: sessions.length
                }
            };

            res.json(response);
        } catch (error) {
            this.handleError(res, error, 'Failed to get test sessions');
        }
    }

    private async getTestSessionById(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;

            const session = await this.dbManager.getTestSessionById(id);
            if (!session) {
                return this.handleNotFound(res, `Test session with ID ${id} not found`);
            }

            const response: ApiResponse = {
                success: true,
                data: session
            };

            res.json(response);
        } catch (error) {
            this.handleError(res, error, 'Failed to get test session');
        }
    }

    private async getTestSteps(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;

            const steps = await this.dbManager.getTestSteps(id);

            const response: ApiResponse = {
                success: true,
                data: steps
            };

            res.json(response);
        } catch (error) {
            this.handleError(res, error, 'Failed to get test steps');
        }
    }

    // Test Suites
    private async getTestSuites(req: Request, res: Response): Promise<void> {
        try {
            const filters = this.extractFilters(req.query);

            const suiteOverview = await this.dbManager.getSuiteOverview(filters);

            const response: ApiResponse = {
                success: true,
                data: suiteOverview
            };

            res.json(response);
        } catch (error) {
            this.handleError(res, error, 'Failed to get test suites');
        }
    }

    private async getTestSuiteDetails(req: Request, res: Response): Promise<void> {
        try {
            const { name } = req.params;
            const filters = this.extractFilters(req.query);

            const sessions = await this.dbManager.getTestSessions({
                ...filters,
                suiteName: name
            });

            if (sessions.length === 0) {
                return this.handleNotFound(res, `Test suite '${name}' not found`);
            }

            // Get memory data for all sessions in the suite
            const sessionIds = sessions.map(s => s.id);
            const memoryData = await this.dbManager.getMemoryDataForSessions(sessionIds);

            const response: ApiResponse = {
                success: true,
                data: {
                    suiteName: name,
                    sessions,
                    memoryData,
                    summary: {
                        totalTests: sessions.length,
                        passCount: sessions.filter(s => s.status === 'pass').length,
                        failCount: sessions.filter(s => s.status === 'fail').length,
                        avgDuration: sessions.reduce((sum, s) => sum + (s.duration || 0), 0) / sessions.length || 0
                    }
                }
            };

            res.json(response);
        } catch (error) {
            this.handleError(res, error, 'Failed to get test suite details');
        }
    }

    // Memory Data
    private async getMemoryData(req: Request, res: Response): Promise<void> {
        try {
            const filters = this.extractFilters(req.query);

            const sessions = await this.dbManager.getTestSessions(filters);
            const sessionIds = sessions.map(s => s.id);
            const memoryData = await this.dbManager.getMemoryDataForSessions(sessionIds);

            const response: ApiResponse = {
                success: true,
                data: {
                    sessions,
                    memoryData
                }
            };

            res.json(response);
        } catch (error) {
            this.handleError(res, error, 'Failed to get memory data');
        }
    }

    private async getSessionMemoryData(req: Request, res: Response): Promise<void> {
        try {
            const { sessionId } = req.params;

            const memoryData = await this.dbManager.getMemoryData(sessionId);

            const response: ApiResponse = {
                success: true,
                data: memoryData
            };

            res.json(response);
        } catch (error) {
            this.handleError(res, error, 'Failed to get session memory data');
        }
    }

    // Test Queue
    private async getTestQueue(req: Request, res: Response): Promise<void> {
        try {
            const queueItems = await this.dbManager.getQueueItems();

            const response: ApiResponse = {
                success: true,
                data: queueItems
            };

            res.json(response);
        } catch (error) {
            this.handleError(res, error, 'Failed to get test queue');
        }
    }

    private async updateQueueItem(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const { status, assignedDevice } = req.body;

            await this.dbManager.updateQueueItemStatus(id, status, assignedDevice);

            // Notify WebSocket clients
            this.wsManager.broadcast('queue:update', { id, status, assignedDevice });

            const response: ApiResponse = {
                success: true,
                data: { message: 'Queue item updated' }
            };

            res.json(response);
        } catch (error) {
            this.handleError(res, error, 'Failed to update queue item');
        }
    }

    // Fragment Analysis
    private async getFragmentAnalysis(req: Request, res: Response): Promise<void> {
        try {
            const fragmentAnalysis = await this.dbManager.getFragmentAnalysis();

            const response: ApiResponse = {
                success: true,
                data: fragmentAnalysis
            };

            res.json(response);
        } catch (error) {
            this.handleError(res, error, 'Failed to get fragment analysis');
        }
    }

    // Device Matrix
    private async getDeviceMatrix(req: Request, res: Response): Promise<void> {
        try {
            const deviceMatrix = await this.dbManager.getDeviceMatrix();

            const response: ApiResponse = {
                success: true,
                data: deviceMatrix
            };

            res.json(response);
        } catch (error) {
            this.handleError(res, error, 'Failed to get device matrix');
        }
    }

    // Real-time Data
    private async getActiveTests(req: Request, res: Response): Promise<void> {
        try {
            const activeTests = await this.dbManager.getActiveTestSessions();

            const response: ApiResponse = {
                success: true,
                data: activeTests
            };

            res.json(response);
        } catch (error) {
            this.handleError(res, error, 'Failed to get active tests');
        }
    }

    private async getRecentAlerts(req: Request, res: Response): Promise<void> {
        try {
            const minutes = parseInt(req.query.minutes as string) || 60;
            const alerts = await this.dbManager.getRecentAlerts(minutes);

            const response: ApiResponse = {
                success: true,
                data: alerts
            };

            res.json(response);
        } catch (error) {
            this.handleError(res, error, 'Failed to get recent alerts');
        }
    }

    // Utility methods
    private extractFilters(query: any): any {
        const filters: any = {};

        if (query.startDate) filters.startDate = new Date(query.startDate);
        if (query.endDate) filters.endDate = new Date(query.endDate);
        if (query.platform) filters.platform = query.platform;
        if (query.environment) filters.environment = query.environment;
        if (query.status) filters.status = query.status;
        if (query.suiteName) filters.suiteName = query.suiteName;
        if (query.testName) filters.testName = query.testName;

        return filters;
    }

    private extractPagination(query: any): any {
        const pagination: any = {};

        if (query.limit) pagination.limit = parseInt(query.limit);
        if (query.offset) pagination.offset = parseInt(query.offset);

        return pagination;
    }

    private handleError(res: Response, error: any, message: string): void {
        logger.error(message, error);

        const errorResponse: ErrorResponse = {
            success: false,
            error: {
                message,
                details: error.message,
                timestamp: new Date().toISOString()
            }
        };

        res.status(500).json(errorResponse);
    }

    private handleNotFound(res: Response, message: string): void {
        const errorResponse: ErrorResponse = {
            success: false,
            error: {
                message,
                timestamp: new Date().toISOString()
            }
        };

        res.status(404).json(errorResponse);
    }
} 