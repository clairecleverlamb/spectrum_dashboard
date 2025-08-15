import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { createServer } from 'http';
import { Server } from 'socket.io';
import path from 'path';
import dotenv from 'dotenv';

import { logger } from './utils/logger';
import { DatabaseManager } from './database/DatabaseManager';
import { ApiRoutes } from './routes/ApiRoutes';
import { WebSocketManager } from './websocket/WebSocketManager';
import { ErrorHandler } from './middleware/ErrorHandler';
import { RateLimiter } from './middleware/RateLimiter';

// Load environment variables
dotenv.config();

const app = express();
const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: process.env.CORS_ORIGIN || "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE"]
    }
});

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

class XScriptDashboardServer {
    private dbManager: DatabaseManager;
    private wsManager: WebSocketManager;
    private apiRoutes: ApiRoutes;

    constructor() {
        this.dbManager = new DatabaseManager();
        this.wsManager = new WebSocketManager(io);
        this.apiRoutes = new ApiRoutes(this.dbManager, this.wsManager);
    }

    async initialize(): Promise<void> {
        try {
            // Security middleware
            app.use(helmet({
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

            // Performance middleware
            app.use(compression());

            // CORS configuration
            app.use(cors({
                origin: process.env.CORS_ORIGIN || "http://localhost:5173",
                credentials: true
            }));

            // Rate limiting
            const rateLimiter = new RateLimiter();
            app.use('/api', rateLimiter.middleware);

            // Body parsing
            app.use(express.json({ limit: '50mb' }));
            app.use(express.urlencoded({ extended: true, limit: '50mb' }));

            // Initialize database connection
            await this.dbManager.connect();
            logger.info('Database connection established');

            // Initialize WebSocket connections
            this.wsManager.initialize();
            logger.info('WebSocket server initialized');

            // API routes
            app.use('/api', this.apiRoutes.getRouter());

            // Health check endpoint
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

            // Serve static files in production
            if (NODE_ENV === 'production') {
                app.use(express.static(path.join(__dirname, '../dist')));

                app.get('*', (req, res) => {
                    res.sendFile(path.join(__dirname, '../dist/index.html'));
                });
            }

            // Error handling middleware
            app.use(ErrorHandler);

            // 404 handler
            app.use('*', (req, res) => {
                res.status(404).json({
                    error: 'Not Found',
                    message: `Route ${req.originalUrl} not found`,
                    timestamp: new Date().toISOString()
                });
            });

            logger.info('XScript Dashboard Server initialized successfully');
        } catch (error) {
            logger.error('Failed to initialize server:', error);
            throw error;
        }
    }

    async start(): Promise<void> {
        try {
            await this.initialize();

            server.listen(PORT, () => {
                logger.info(`🚀 XScript Dashboard Server running on port ${PORT}`);
                logger.info(`📊 Dashboard URL: http://localhost:${PORT}`);
                logger.info(`🌍 Environment: ${NODE_ENV}`);
                logger.info(`📡 WebSocket server ready for real-time updates`);
            });

            // Graceful shutdown handlers
            process.on('SIGTERM', () => this.shutdown('SIGTERM'));
            process.on('SIGINT', () => this.shutdown('SIGINT'));
            process.on('uncaughtException', (error) => {
                logger.error('Uncaught Exception:', error);
                this.shutdown('uncaughtException');
            });
            process.on('unhandledRejection', (reason, promise) => {
                logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
                this.shutdown('unhandledRejection');
            });

        } catch (error) {
            logger.error('Failed to start server:', error);
            process.exit(1);
        }
    }

    private async shutdown(signal: string): Promise<void> {
        logger.info(`Received ${signal}, starting graceful shutdown...`);

        try {
            // Close server
            server.close(() => {
                logger.info('HTTP server closed');
            });

            // Close WebSocket connections
            io.close(() => {
                logger.info('WebSocket server closed');
            });

            // Close database connections
            await this.dbManager.disconnect();
            logger.info('Database connections closed');

            logger.info('Graceful shutdown completed');
            process.exit(0);
        } catch (error) {
            logger.error('Error during shutdown:', error);
            process.exit(1);
        }
    }
}

// Start the server
const dashboardServer = new XScriptDashboardServer();
dashboardServer.start().catch((error) => {
    logger.error('Failed to start XScript Dashboard Server:', error);
    process.exit(1);
});

export default app; 