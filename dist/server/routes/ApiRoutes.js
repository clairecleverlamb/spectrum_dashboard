"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiRoutes = void 0;
const express_1 = require("express");
const logger_1 = require("../utils/logger");
class ApiRoutes {
    constructor(dbManager, wsManager) {
        this.router = (0, express_1.Router)();
        this.dbManager = dbManager;
        this.wsManager = wsManager;
        this.setupRoutes();
    }
    setupRoutes() {
        this.router.get('/overview', this.getOverview.bind(this));
        this.router.get('/dashboard-stats', this.getDashboardStats.bind(this));
        this.router.get('/sessions', this.getTestSessions.bind(this));
        this.router.get('/sessions/:id', this.getTestSessionById.bind(this));
        this.router.get('/sessions/:id/steps', this.getTestSteps.bind(this));
        this.router.get('/suites', this.getTestSuites.bind(this));
        this.router.get('/suites/:name', this.getTestSuiteDetails.bind(this));
        this.router.get('/memory', this.getMemoryData.bind(this));
        this.router.get('/memory/session/:sessionId', this.getSessionMemoryData.bind(this));
        this.router.get('/queue', this.getTestQueue.bind(this));
        this.router.put('/queue/:id', this.updateQueueItem.bind(this));
        this.router.get('/fragments', this.getFragmentAnalysis.bind(this));
        this.router.get('/devices', this.getDeviceMatrix.bind(this));
        this.router.get('/realtime/active', this.getActiveTests.bind(this));
        this.router.get('/realtime/alerts', this.getRecentAlerts.bind(this));
    }
    getRouter() {
        return this.router;
    }
    async getOverview(req, res) {
        try {
            const filters = this.extractFilters(req.query);
            const [suiteOverview, deviceMatrix, activeTests, recentAlerts] = await Promise.all([
                this.dbManager.getSuiteOverview(filters),
                this.dbManager.getDeviceMatrix(),
                this.dbManager.getActiveTestSessions(),
                this.dbManager.getRecentAlerts(60)
            ]);
            const response = {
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
        }
        catch (error) {
            this.handleError(res, error, 'Failed to get overview data');
        }
    }
    async getDashboardStats(req, res) {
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
            const response = {
                success: true,
                data: stats
            };
            res.json(response);
        }
        catch (error) {
            this.handleError(res, error, 'Failed to get dashboard stats');
        }
    }
    async getTestSessions(req, res) {
        try {
            const filters = this.extractFilters(req.query);
            const pagination = this.extractPagination(req.query);
            const sessions = await this.dbManager.getTestSessions({
                ...filters,
                ...pagination
            });
            const response = {
                success: true,
                data: sessions,
                pagination: {
                    limit: pagination.limit || 50,
                    offset: pagination.offset || 0,
                    total: sessions.length
                }
            };
            res.json(response);
        }
        catch (error) {
            this.handleError(res, error, 'Failed to get test sessions');
        }
    }
    async getTestSessionById(req, res) {
        try {
            const { id } = req.params;
            const session = await this.dbManager.getTestSessionById(id);
            if (!session) {
                return this.handleNotFound(res, `Test session with ID ${id} not found`);
            }
            const response = {
                success: true,
                data: session
            };
            res.json(response);
        }
        catch (error) {
            this.handleError(res, error, 'Failed to get test session');
        }
    }
    async getTestSteps(req, res) {
        try {
            const { id } = req.params;
            const steps = await this.dbManager.getTestSteps(id);
            const response = {
                success: true,
                data: steps
            };
            res.json(response);
        }
        catch (error) {
            this.handleError(res, error, 'Failed to get test steps');
        }
    }
    async getTestSuites(req, res) {
        try {
            const filters = this.extractFilters(req.query);
            const suiteOverview = await this.dbManager.getSuiteOverview(filters);
            const response = {
                success: true,
                data: suiteOverview
            };
            res.json(response);
        }
        catch (error) {
            this.handleError(res, error, 'Failed to get test suites');
        }
    }
    async getTestSuiteDetails(req, res) {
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
            const sessionIds = sessions.map(s => s.id);
            const memoryData = await this.dbManager.getMemoryDataForSessions(sessionIds);
            const response = {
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
        }
        catch (error) {
            this.handleError(res, error, 'Failed to get test suite details');
        }
    }
    async getMemoryData(req, res) {
        try {
            const filters = this.extractFilters(req.query);
            const sessions = await this.dbManager.getTestSessions(filters);
            const sessionIds = sessions.map(s => s.id);
            const memoryData = await this.dbManager.getMemoryDataForSessions(sessionIds);
            const response = {
                success: true,
                data: {
                    sessions,
                    memoryData
                }
            };
            res.json(response);
        }
        catch (error) {
            this.handleError(res, error, 'Failed to get memory data');
        }
    }
    async getSessionMemoryData(req, res) {
        try {
            const { sessionId } = req.params;
            const memoryData = await this.dbManager.getMemoryData(sessionId);
            const response = {
                success: true,
                data: memoryData
            };
            res.json(response);
        }
        catch (error) {
            this.handleError(res, error, 'Failed to get session memory data');
        }
    }
    async getTestQueue(req, res) {
        try {
            const queueItems = await this.dbManager.getQueueItems();
            const response = {
                success: true,
                data: queueItems
            };
            res.json(response);
        }
        catch (error) {
            this.handleError(res, error, 'Failed to get test queue');
        }
    }
    async updateQueueItem(req, res) {
        try {
            const { id } = req.params;
            const { status, assignedDevice } = req.body;
            await this.dbManager.updateQueueItemStatus(id, status, assignedDevice);
            this.wsManager.broadcast('queue:update', { id, status, assignedDevice });
            const response = {
                success: true,
                data: { message: 'Queue item updated' }
            };
            res.json(response);
        }
        catch (error) {
            this.handleError(res, error, 'Failed to update queue item');
        }
    }
    async getFragmentAnalysis(req, res) {
        try {
            const fragmentAnalysis = await this.dbManager.getFragmentAnalysis();
            const response = {
                success: true,
                data: fragmentAnalysis
            };
            res.json(response);
        }
        catch (error) {
            this.handleError(res, error, 'Failed to get fragment analysis');
        }
    }
    async getDeviceMatrix(req, res) {
        try {
            const deviceMatrix = await this.dbManager.getDeviceMatrix();
            const response = {
                success: true,
                data: deviceMatrix
            };
            res.json(response);
        }
        catch (error) {
            this.handleError(res, error, 'Failed to get device matrix');
        }
    }
    async getActiveTests(req, res) {
        try {
            const activeTests = await this.dbManager.getActiveTestSessions();
            const response = {
                success: true,
                data: activeTests
            };
            res.json(response);
        }
        catch (error) {
            this.handleError(res, error, 'Failed to get active tests');
        }
    }
    async getRecentAlerts(req, res) {
        try {
            const minutes = parseInt(req.query.minutes) || 60;
            const alerts = await this.dbManager.getRecentAlerts(minutes);
            const response = {
                success: true,
                data: alerts
            };
            res.json(response);
        }
        catch (error) {
            this.handleError(res, error, 'Failed to get recent alerts');
        }
    }
    extractFilters(query) {
        const filters = {};
        if (query.startDate)
            filters.startDate = new Date(query.startDate);
        if (query.endDate)
            filters.endDate = new Date(query.endDate);
        if (query.platform)
            filters.platform = query.platform;
        if (query.environment)
            filters.environment = query.environment;
        if (query.status)
            filters.status = query.status;
        if (query.suiteName)
            filters.suiteName = query.suiteName;
        if (query.testName)
            filters.testName = query.testName;
        return filters;
    }
    extractPagination(query) {
        const pagination = {};
        if (query.limit)
            pagination.limit = parseInt(query.limit);
        if (query.offset)
            pagination.offset = parseInt(query.offset);
        return pagination;
    }
    handleError(res, error, message) {
        logger_1.logger.error(message, error);
        const errorResponse = {
            success: false,
            error: {
                message,
                details: error.message,
                timestamp: new Date().toISOString()
            }
        };
        res.status(500).json(errorResponse);
    }
    handleNotFound(res, message) {
        const errorResponse = {
            success: false,
            error: {
                message,
                timestamp: new Date().toISOString()
            }
        };
        res.status(404).json(errorResponse);
    }
}
exports.ApiRoutes = ApiRoutes;
