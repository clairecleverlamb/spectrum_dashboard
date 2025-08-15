import { Server } from 'socket.io';
import { logger } from '../utils/logger';

export interface WebSocketEvent {
    type: string;
    data: any;
    timestamp: string;
}

export class WebSocketManager {
    private io: Server;
    private connectedClients: Map<string, any> = new Map();

    constructor(io: Server) {
        this.io = io;
    }

    initialize(): void {
        this.io.on('connection', (socket) => {
            logger.info(`Client connected: ${socket.id}`);
            this.connectedClients.set(socket.id, socket);

            // Handle client events
            socket.on('subscribe', (channel: string) => {
                socket.join(channel);
                logger.info(`Client ${socket.id} subscribed to ${channel}`);
            });

            socket.on('unsubscribe', (channel: string) => {
                socket.leave(channel);
                logger.info(`Client ${socket.id} unsubscribed from ${channel}`);
            });

            socket.on('disconnect', () => {
                logger.info(`Client disconnected: ${socket.id}`);
                this.connectedClients.delete(socket.id);
            });

            // Send initial connection acknowledgment
            socket.emit('connected', {
                message: 'Connected to XScript Dashboard',
                timestamp: new Date().toISOString(),
                clientId: socket.id
            });
        });

        logger.info('WebSocket manager initialized');
    }

    // Broadcast to all connected clients
    broadcast(eventType: string, data: any): void {
        const event: WebSocketEvent = {
            type: eventType,
            data,
            timestamp: new Date().toISOString()
        };

        this.io.emit(eventType, event);
        logger.debug(`Broadcasted event: ${eventType}`, { clientCount: this.connectedClients.size });
    }

    // Broadcast to specific channel
    broadcastToChannel(channel: string, eventType: string, data: any): void {
        const event: WebSocketEvent = {
            type: eventType,
            data,
            timestamp: new Date().toISOString()
        };

        this.io.to(channel).emit(eventType, event);
        logger.debug(`Broadcasted to channel ${channel}: ${eventType}`);
    }

    // Send to specific client
    sendToClient(clientId: string, eventType: string, data: any): void {
        const socket = this.connectedClients.get(clientId);
        if (socket) {
            const event: WebSocketEvent = {
                type: eventType,
                data,
                timestamp: new Date().toISOString()
            };

            socket.emit(eventType, event);
            logger.debug(`Sent to client ${clientId}: ${eventType}`);
        }
    }

    // Get connection statistics
    getStats(): any {
        return {
            connectedClients: this.connectedClients.size,
            rooms: this.io.sockets.adapter.rooms.size,
            timestamp: new Date().toISOString()
        };
    }

    // Specific dashboard event methods
    notifyTestStarted(testData: any): void {
        this.broadcast('test:started', testData);
    }

    notifyTestCompleted(testData: any): void {
        this.broadcast('test:completed', testData);
    }

    notifyTestFailed(testData: any): void {
        this.broadcast('test:failed', testData);
    }

    notifyMemoryUpdate(memoryData: any): void {
        this.broadcastToChannel('memory', 'memory:update', memoryData);
    }

    notifyQueueUpdate(queueData: any): void {
        this.broadcastToChannel('queue', 'queue:update', queueData);
    }

    notifyAlert(alertData: any): void {
        this.broadcast('alert:new', alertData);
    }

    notifyPerformanceUpdate(performanceData: any): void {
        this.broadcastToChannel('performance', 'performance:update', performanceData);
    }
} 