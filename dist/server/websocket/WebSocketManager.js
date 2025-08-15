"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebSocketManager = void 0;
const logger_1 = require("../utils/logger");
class WebSocketManager {
    constructor(io) {
        this.connectedClients = new Map();
        this.io = io;
    }
    initialize() {
        this.io.on('connection', (socket) => {
            logger_1.logger.info(`Client connected: ${socket.id}`);
            this.connectedClients.set(socket.id, socket);
            socket.on('subscribe', (channel) => {
                socket.join(channel);
                logger_1.logger.info(`Client ${socket.id} subscribed to ${channel}`);
            });
            socket.on('unsubscribe', (channel) => {
                socket.leave(channel);
                logger_1.logger.info(`Client ${socket.id} unsubscribed from ${channel}`);
            });
            socket.on('disconnect', () => {
                logger_1.logger.info(`Client disconnected: ${socket.id}`);
                this.connectedClients.delete(socket.id);
            });
            socket.emit('connected', {
                message: 'Connected to XScript Dashboard',
                timestamp: new Date().toISOString(),
                clientId: socket.id
            });
        });
        logger_1.logger.info('WebSocket manager initialized');
    }
    broadcast(eventType, data) {
        const event = {
            type: eventType,
            data,
            timestamp: new Date().toISOString()
        };
        this.io.emit(eventType, event);
        logger_1.logger.debug(`Broadcasted event: ${eventType}`, { clientCount: this.connectedClients.size });
    }
    broadcastToChannel(channel, eventType, data) {
        const event = {
            type: eventType,
            data,
            timestamp: new Date().toISOString()
        };
        this.io.to(channel).emit(eventType, event);
        logger_1.logger.debug(`Broadcasted to channel ${channel}: ${eventType}`);
    }
    sendToClient(clientId, eventType, data) {
        const socket = this.connectedClients.get(clientId);
        if (socket) {
            const event = {
                type: eventType,
                data,
                timestamp: new Date().toISOString()
            };
            socket.emit(eventType, event);
            logger_1.logger.debug(`Sent to client ${clientId}: ${eventType}`);
        }
    }
    getStats() {
        return {
            connectedClients: this.connectedClients.size,
            rooms: this.io.sockets.adapter.rooms.size,
            timestamp: new Date().toISOString()
        };
    }
    notifyTestStarted(testData) {
        this.broadcast('test:started', testData);
    }
    notifyTestCompleted(testData) {
        this.broadcast('test:completed', testData);
    }
    notifyTestFailed(testData) {
        this.broadcast('test:failed', testData);
    }
    notifyMemoryUpdate(memoryData) {
        this.broadcastToChannel('memory', 'memory:update', memoryData);
    }
    notifyQueueUpdate(queueData) {
        this.broadcastToChannel('queue', 'queue:update', queueData);
    }
    notifyAlert(alertData) {
        this.broadcast('alert:new', alertData);
    }
    notifyPerformanceUpdate(performanceData) {
        this.broadcastToChannel('performance', 'performance:update', performanceData);
    }
}
exports.WebSocketManager = WebSocketManager;
