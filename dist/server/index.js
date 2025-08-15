"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const compression_1 = __importDefault(require("compression"));
const http_1 = require("http");
const socket_io_1 = require("socket.io");
const path_1 = __importDefault(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
const logger_1 = require("./utils/logger");
const DatabaseManager_1 = require("./database/DatabaseManager");
const ApiRoutes_1 = require("./routes/ApiRoutes");
const WebSocketManager_1 = require("./websocket/WebSocketManager");
const ErrorHandler_1 = require("./middleware/ErrorHandler");
const RateLimiter_1 = require("./middleware/RateLimiter");
dotenv_1.default.config();
const app = (0, express_1.default)();
const server = (0, http_1.createServer)(app);
const io = new socket_io_1.Server(server, {
    cors: {
        origin: process.env.CORS_ORIGIN || "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE"]
    }
});
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';
class XScriptDashboardServer {
    constructor() {
        this.dbManager = new DatabaseManager_1.DatabaseManager();
        this.wsManager = new WebSocketManager_1.WebSocketManager(io);
        this.apiRoutes = new ApiRoutes_1.ApiRoutes(this.dbManager, this.wsManager);
    }
    async initialize() {
        try {
            app.use((0, helmet_1.default)({
                contentSecurityPolicy: {
                    directives: {
                        defaultSrc: ["'self'"],
                        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
                        fontSrc: ["'self'", "https://fonts.gstatic.com"],
                        scriptSrc: ["'self'", "'unsafe-inline'"],
                        imgSrc: ["'self'", "data:", "https:"],
                        connectSrc: ["'self'", "ws:", "wss:"]
                    }
                }
            }));
            app.use((0, compression_1.default)());
            app.use((0, cors_1.default)({
                origin: process.env.CORS_ORIGIN || "http://localhost:5173",
                credentials: true
            }));
            app.use('/api', RateLimiter_1.RateLimiter);
            app.use(express_1.default.json({ limit: '50mb' }));
            app.use(express_1.default.urlencoded({ extended: true, limit: '50mb' }));
            await this.dbManager.connect();
            logger_1.logger.info('Database connection established');
            this.wsManager.initialize();
            logger_1.logger.info('WebSocket server initialized');
            app.use('/api', this.apiRoutes.getRouter());
            app.get('/health', (req, res) => {
                res.json({
                    status: 'healthy',
                    timestamp: new Date().toISOString(),
                    uptime: process.uptime(),
                    memory: process.memoryUsage(),
                    database: this.dbManager.isConnected(),
                    environment: NODE_ENV
                });
            });
            if (NODE_ENV === 'production') {
                app.use(express_1.default.static(path_1.default.join(__dirname, '../dist')));
                app.get('*', (req, res) => {
                    res.sendFile(path_1.default.join(__dirname, '../dist/index.html'));
                });
            }
            app.use(ErrorHandler_1.ErrorHandler);
            app.use('*', (req, res) => {
                res.status(404).json({
                    error: 'Not Found',
                    message: `Route ${req.originalUrl} not found`,
                    timestamp: new Date().toISOString()
                });
            });
            logger_1.logger.info('XScript Dashboard Server initialized successfully');
        }
        catch (error) {
            logger_1.logger.error('Failed to initialize server:', error);
            throw error;
        }
    }
    async start() {
        try {
            await this.initialize();
            server.listen(PORT, () => {
                logger_1.logger.info(`🚀 XScript Dashboard Server running on port ${PORT}`);
                logger_1.logger.info(`📊 Dashboard URL: http://localhost:${PORT}`);
                logger_1.logger.info(`🌍 Environment: ${NODE_ENV}`);
                logger_1.logger.info(`📡 WebSocket server ready for real-time updates`);
            });
            process.on('SIGTERM', () => this.shutdown('SIGTERM'));
            process.on('SIGINT', () => this.shutdown('SIGINT'));
            process.on('uncaughtException', (error) => {
                logger_1.logger.error('Uncaught Exception:', error);
                this.shutdown('uncaughtException');
            });
            process.on('unhandledRejection', (reason, promise) => {
                logger_1.logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
                this.shutdown('unhandledRejection');
            });
        }
        catch (error) {
            logger_1.logger.error('Failed to start server:', error);
            process.exit(1);
        }
    }
    async shutdown(signal) {
        logger_1.logger.info(`Received ${signal}, starting graceful shutdown...`);
        try {
            server.close(() => {
                logger_1.logger.info('HTTP server closed');
            });
            io.close(() => {
                logger_1.logger.info('WebSocket server closed');
            });
            await this.dbManager.disconnect();
            logger_1.logger.info('Database connections closed');
            logger_1.logger.info('Graceful shutdown completed');
            process.exit(0);
        }
        catch (error) {
            logger_1.logger.error('Error during shutdown:', error);
            process.exit(1);
        }
    }
}
const dashboardServer = new XScriptDashboardServer();
dashboardServer.start().catch((error) => {
    logger_1.logger.error('Failed to start XScript Dashboard Server:', error);
    process.exit(1);
});
exports.default = app;
