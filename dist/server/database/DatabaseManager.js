"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseManager = void 0;
const promise_1 = __importDefault(require("mysql2/promise"));
const logger_1 = require("../utils/logger");
class DatabaseManager {
    constructor() {
        this.pool = null;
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
    async connect() {
        try {
            this.pool = promise_1.default.createPool({
                host: this.config.host,
                user: this.config.user,
                password: this.config.password,
                database: this.config.database,
                port: this.config.port,
                connectionLimit: this.config.connectionLimit,
                acquireTimeout: this.config.acquireTimeout,
                timeout: this.config.timeout,
                ssl: false,
                waitForConnections: true,
                queueLimit: 0
            });
            const connection = await this.pool.getConnection();
            await connection.ping();
            connection.release();
            logger_1.logger.info('Database connection pool created successfully');
        }
        catch (error) {
            logger_1.logger.error('Failed to create database connection pool:', error);
            throw error;
        }
    }
    async disconnect() {
        if (this.pool) {
            await this.pool.end();
            this.pool = null;
            logger_1.logger.info('Database connection pool closed');
        }
    }
    isConnected() {
        return this.pool !== null;
    }
    async executeQuery(query, params = []) {
        if (!this.pool) {
            throw new Error('Database not connected');
        }
        try {
            const [rows] = await this.pool.execute(query, params);
            return rows;
        }
        catch (error) {
            logger_1.logger.error('Database query failed:', { query, params, error });
            throw error;
        }
    }
    async getTestSessions(filters = {}) {
        let query = `
      SELECT 
        id, sessionName, suiteName, testName, platform, osVersion, 
        environment, deviceName, startTime, endTime, status,
        memoryPeak, cpuUsage, duration
      FROM test_sessions 
      WHERE 1=1
    `;
        const params = [];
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
        return this.executeQuery(query, params);
    }
    async getTestSessionById(id) {
        const query = `
      SELECT 
        id, sessionName, suiteName, testName, platform, osVersion,
        environment, deviceName, startTime, endTime, status,
        memoryPeak, cpuUsage, duration
      FROM test_sessions 
      WHERE id = ?
    `;
        const results = await this.executeQuery(query, [id]);
        return results.length > 0 ? results[0] : null;
    }
    async getMemoryData(sessionId) {
        const query = `
      SELECT 
        sessionId, timestamp, memoryUsage, memoryPeak, 
        memoryAverage, gcCount
      FROM memory_data 
      WHERE sessionId = ?
      ORDER BY timestamp ASC
    `;
        return this.executeQuery(query, [sessionId]);
    }
    async getMemoryDataForSessions(sessionIds) {
        if (sessionIds.length === 0)
            return [];
        const placeholders = sessionIds.map(() => '?').join(',');
        const query = `
      SELECT 
        sessionId, timestamp, memoryUsage, memoryPeak,
        memoryAverage, gcCount
      FROM memory_data 
      WHERE sessionId IN (${placeholders})
      ORDER BY sessionId, timestamp ASC
    `;
        return this.executeQuery(query, sessionIds);
    }
    async getPerformanceData(sessionId) {
        const query = `
      SELECT 
        sessionId, timestamp, cpuUsage, batteryLevel,
        networkLatency, renderTime, frameRate
      FROM performance_data 
      WHERE sessionId = ?
      ORDER BY timestamp ASC
    `;
        return this.executeQuery(query, [sessionId]);
    }
    async getTestSteps(sessionId) {
        const query = `
      SELECT 
        sessionId, stepNumber, stepName, stepType,
        startTime, endTime, status, errorMessage, screenshot
      FROM test_steps 
      WHERE sessionId = ?
      ORDER BY stepNumber ASC
    `;
        return this.executeQuery(query, [sessionId]);
    }
    async getQueueItems() {
        const query = `
      SELECT 
        id, suiteName, testName, priority, status,
        createdAt, startedAt, completedAt, assignedDevice
      FROM test_queue 
      ORDER BY priority DESC, createdAt ASC
    `;
        return this.executeQuery(query);
    }
    async updateQueueItemStatus(id, status, assignedDevice) {
        let query = 'UPDATE test_queue SET status = ?';
        const params = [status];
        if (status === 'running' && assignedDevice) {
            query += ', assignedDevice = ?, startedAt = NOW()';
            params.push(assignedDevice);
        }
        else if (status === 'completed' || status === 'failed') {
            query += ', completedAt = NOW()';
        }
        query += ' WHERE id = ?';
        params.push(id);
        await this.executeQuery(query, params);
    }
    async getSuiteOverview(filters = {}) {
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
        const params = [];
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
    async getTestTrends(testName, days = 30) {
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
    async getDeviceMatrix() {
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
    async getFragmentAnalysis() {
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
    async getActiveTestSessions() {
        const query = `
      SELECT 
        id, sessionName, suiteName, testName, platform, osVersion,
        environment, deviceName, startTime, status
      FROM test_sessions 
      WHERE status = 'running'
      ORDER BY startTime DESC
    `;
        return this.executeQuery(query);
    }
    async getRecentAlerts(minutes = 60) {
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
exports.DatabaseManager = DatabaseManager;
