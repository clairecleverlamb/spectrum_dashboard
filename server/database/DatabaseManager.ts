import mysql from 'mysql2/promise';
import { logger } from '../utils/logger';

export interface DatabaseConfig {
    host: string;
    user: string;
    password: string;
    database: string;
    port: number;
    connectionLimit: number;
    acquireTimeout: number;
    timeout: number;
}

export interface TestSession {
    id: string;
    sessionName: string;
    suiteName: string;
    testName: string;
    platform: string;
    osVersion: string;
    environment: string;
    deviceName: string;
    startTime: Date;
    endTime: Date;
    status: 'pass' | 'fail' | 'pending' | 'running';
    memoryPeak: number;
    cpuUsage: number;
    duration: number;
}

export interface MemoryData {
    sessionId: string;
    timestamp: Date;
    memoryUsage: number;
    memoryPeak: number;
    memoryAverage: number;
    gcCount: number;
}

export interface PerformanceData {
    sessionId: string;
    timestamp: Date;
    cpuUsage: number;
    batteryLevel: number;
    networkLatency: number;
    renderTime: number;
    frameRate: number;
}

export interface TestStep {
    sessionId: string;
    stepNumber: number;
    stepName: string;
    stepType: string;
    startTime: Date;
    endTime: Date;
    status: 'pass' | 'fail' | 'pending';
    errorMessage?: string;
    screenshot?: string;
}

export interface QueueItem {
    id: string;
    suiteName: string;
    testName: string;
    priority: number;
    status: 'pending' | 'running' | 'completed' | 'failed';
    createdAt: Date;
    startedAt?: Date;
    completedAt?: Date;
    assignedDevice?: string;
}

export class DatabaseManager {
    private pool: mysql.Pool | null = null;
    private config: DatabaseConfig;

    constructor() {
        this.config = {
            host: process.env.XS_AUTO_DB || 'localhost',
            user: process.env.XS_AUTO_DB_USER || 'root',
            password: process.env.XS_AUTO_DB_PASS || '',
            database: process.env.XS_AUTO_DB_NAME || 'EXCESSAUTO',
            port: parseInt(process.env.XS_AUTO_DB_PORT || '3306'),
            connectionLimit: 20,
            acquireTimeout: 60000,
            timeout: 60000
        };
    }

    async connect(): Promise<void> {
        try {
            this.pool = mysql.createPool({
                host: this.config.host,
                user: this.config.user,
                password: this.config.password,
                database: this.config.database,
                port: this.config.port,
                connectionLimit: this.config.connectionLimit,
                waitForConnections: true,
                queueLimit: 0
            });

            // Test connection
            const connection = await this.pool.getConnection();
            await connection.ping();
            connection.release();

            logger.info('Database connection pool created successfully');
        } catch (error) {
            logger.error('Failed to create database connection pool:', error);
            throw error;
        }
    }

    async disconnect(): Promise<void> {
        if (this.pool) {
            await this.pool.end();
            this.pool = null;
            logger.info('Database connection pool closed');
        }
    }

    isConnected(): boolean {
        return this.pool !== null;
    }

    private async executeQuery<T = any>(query: string, params: any[] = []): Promise<T[]> {
        if (!this.pool) {
            throw new Error('Database not connected');
        }

        try {
            const [rows] = await this.pool.execute(query, params);
            return rows as T[];
        } catch (error) {
            logger.error('Database query failed:', { query, params, error });
            throw error;
        }
    }

    // Test Sessions
    async getTestSessions(filters: {
        startDate?: Date;
        endDate?: Date;
        platform?: string;
        environment?: string;
        status?: string;
        suiteName?: string;
        testName?: string;
        limit?: number;
        offset?: number;
    } = {}): Promise<TestSession[]> {
        let query = `
      SELECT 
        id, sessionName, suiteName, testName, platform, osVersion, 
        environment, deviceName, startTime, endTime, status,
        memoryPeak, cpuUsage, duration
      FROM test_sessions 
      WHERE 1=1
    `;

        const params: any[] = [];

        if (filters.startDate) {
            query += ' AND startTime >= ?';
            params.push(filters.startDate);
        }

        if (filters.endDate) {
            query += ' AND endTime <= ?';
            params.push(filters.endDate);
        }

        if (filters.platform) {
            query += ' AND platform = ?';
            params.push(filters.platform);
        }

        if (filters.environment) {
            query += ' AND environment = ?';
            params.push(filters.environment);
        }

        if (filters.status) {
            query += ' AND status = ?';
            params.push(filters.status);
        }

        if (filters.suiteName) {
            query += ' AND suiteName = ?';
            params.push(filters.suiteName);
        }

        if (filters.testName) {
            query += ' AND testName = ?';
            params.push(filters.testName);
        }

        query += ' ORDER BY startTime DESC';

        if (filters.limit) {
            query += ' LIMIT ?';
            params.push(filters.limit);

            if (filters.offset) {
                query += ' OFFSET ?';
                params.push(filters.offset);
            }
        }

        return this.executeQuery<TestSession>(query, params);
    }

    async getTestSessionById(id: string): Promise<TestSession | null> {
        const query = `
      SELECT 
        id, sessionName, suiteName, testName, platform, osVersion,
        environment, deviceName, startTime, endTime, status,
        memoryPeak, cpuUsage, duration
      FROM test_sessions 
      WHERE id = ?
    `;

        const results = await this.executeQuery<TestSession>(query, [id]);
        return results.length > 0 ? results[0] : null;
    }

    // Memory Data
    async getMemoryData(sessionId: string): Promise<MemoryData[]> {
        const query = `
      SELECT 
        sessionId, timestamp, memoryUsage, memoryPeak, 
        memoryAverage, gcCount
      FROM memory_data 
      WHERE sessionId = ?
      ORDER BY timestamp ASC
    `;

        return this.executeQuery<MemoryData>(query, [sessionId]);
    }

    async getMemoryDataForSessions(sessionIds: string[]): Promise<MemoryData[]> {
        if (sessionIds.length === 0) return [];

        const placeholders = sessionIds.map(() => '?').join(',');
        const query = `
      SELECT 
        sessionId, timestamp, memoryUsage, memoryPeak,
        memoryAverage, gcCount
      FROM memory_data 
      WHERE sessionId IN (${placeholders})
      ORDER BY sessionId, timestamp ASC
    `;

        return this.executeQuery<MemoryData>(query, sessionIds);
    }

    // Performance Data
    async getPerformanceData(sessionId: string): Promise<PerformanceData[]> {
        const query = `
      SELECT 
        sessionId, timestamp, cpuUsage, batteryLevel,
        networkLatency, renderTime, frameRate
      FROM performance_data 
      WHERE sessionId = ?
      ORDER BY timestamp ASC
    `;

        return this.executeQuery<PerformanceData>(query, [sessionId]);
    }

    // Test Steps
    async getTestSteps(sessionId: string): Promise<TestStep[]> {
        const query = `
      SELECT 
        sessionId, stepNumber, stepName, stepType,
        startTime, endTime, status, errorMessage, screenshot
      FROM test_steps 
      WHERE sessionId = ?
      ORDER BY stepNumber ASC
    `;

        return this.executeQuery<TestStep>(query, [sessionId]);
    }

    // Test Queue
    async getQueueItems(): Promise<QueueItem[]> {
        const query = `
      SELECT 
        id, suiteName, testName, priority, status,
        createdAt, startedAt, completedAt, assignedDevice
      FROM test_queue 
      ORDER BY priority DESC, createdAt ASC
    `;

        return this.executeQuery<QueueItem>(query);
    }

    async updateQueueItemStatus(id: string, status: QueueItem['status'], assignedDevice?: string): Promise<void> {
        let query = 'UPDATE test_queue SET status = ?';
        const params: any[] = [status];

        if (status === 'running' && assignedDevice) {
            query += ', assignedDevice = ?, startedAt = NOW()';
            params.push(assignedDevice);
        } else if (status === 'completed' || status === 'failed') {
            query += ', completedAt = NOW()';
        }

        query += ' WHERE id = ?';
        params.push(id);

        await this.executeQuery(query, params);
    }

    // Analytics and Aggregations
    async getSuiteOverview(filters: {
        startDate?: Date;
        endDate?: Date;
        platform?: string;
        environment?: string;
    } = {}): Promise<any[]> {
        let query = `
      SELECT 
        suiteName,
        COUNT(*) as totalTests,
        SUM(CASE WHEN status = 'pass' THEN 1 ELSE 0 END) as passCount,
        SUM(CASE WHEN status = 'fail' THEN 1 ELSE 0 END) as failCount,
        AVG(duration) as avgDuration,
        AVG(memoryPeak) as avgMemoryPeak,
        AVG(cpuUsage) as avgCpuUsage
      FROM test_sessions 
      WHERE 1=1
    `;

        const params: any[] = [];

        if (filters.startDate) {
            query += ' AND startTime >= ?';
            params.push(filters.startDate);
        }

        if (filters.endDate) {
            query += ' AND endTime <= ?';
            params.push(filters.endDate);
        }

        if (filters.platform) {
            query += ' AND platform = ?';
            params.push(filters.platform);
        }

        if (filters.environment) {
            query += ' AND environment = ?';
            params.push(filters.environment);
        }

        query += ' GROUP BY suiteName ORDER BY suiteName';

        return this.executeQuery(query, params);
    }

    async getTestTrends(testName: string, days: number = 30): Promise<any[]> {
        const query = `
      SELECT 
        DATE(startTime) as date,
        COUNT(*) as totalRuns,
        SUM(CASE WHEN status = 'pass' THEN 1 ELSE 0 END) as passCount,
        AVG(duration) as avgDuration,
        AVG(memoryPeak) as avgMemoryPeak
      FROM test_sessions 
      WHERE testName = ? AND startTime >= DATE_SUB(NOW(), INTERVAL ? DAY)
      GROUP BY DATE(startTime)
      ORDER BY date ASC
    `;

        return this.executeQuery(query, [testName, days]);
    }

    async getDeviceMatrix(): Promise<any[]> {
        const query = `
      SELECT 
        platform,
        osVersion,
        deviceName,
        COUNT(*) as testCount,
        SUM(CASE WHEN status = 'pass' THEN 1 ELSE 0 END) as passCount,
        SUM(CASE WHEN status = 'fail' THEN 1 ELSE 0 END) as failCount,
        AVG(duration) as avgDuration
      FROM test_sessions 
      WHERE startTime >= DATE_SUB(NOW(), INTERVAL 7 DAY)
      GROUP BY platform, osVersion, deviceName
      ORDER BY platform, osVersion, deviceName
    `;

        return this.executeQuery(query);
    }

    async getFragmentAnalysis(): Promise<any[]> {
        const query = `
      SELECT 
        stepName as fragmentName,
        COUNT(*) as executionCount,
        SUM(CASE WHEN status = 'pass' THEN 1 ELSE 0 END) as passCount,
        SUM(CASE WHEN status = 'fail' THEN 1 ELSE 0 END) as failCount,
        AVG(TIMESTAMPDIFF(MICROSECOND, startTime, endTime) / 1000) as avgDurationMs
      FROM test_steps 
      WHERE startTime >= DATE_SUB(NOW(), INTERVAL 7 DAY)
      GROUP BY stepName
      HAVING executionCount > 5
      ORDER BY executionCount DESC
    `;

        return this.executeQuery(query);
    }

    // Real-time data for WebSocket updates
    async getActiveTestSessions(): Promise<TestSession[]> {
        const query = `
      SELECT 
        id, sessionName, suiteName, testName, platform, osVersion,
        environment, deviceName, startTime, status
      FROM test_sessions 
      WHERE status = 'running'
      ORDER BY startTime DESC
    `;

        return this.executeQuery<TestSession>(query);
    }

    async getRecentAlerts(minutes: number = 60): Promise<any[]> {
        const query = `
      SELECT 
        id, alertType, severity, message, sessionId, 
        testName, timestamp
      FROM alerts 
      WHERE timestamp >= DATE_SUB(NOW(), INTERVAL ? MINUTE)
      ORDER BY timestamp DESC
    `;

        return this.executeQuery(query, [minutes]);
    }
} 