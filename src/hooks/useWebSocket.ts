import { useState, useEffect, useCallback, useRef } from 'react';
import { io, Socket } from 'socket.io-client';

export interface WebSocketEvent {
    type: string;
    data: any;
    timestamp: string;
}

export interface UseWebSocketReturn {
    isConnected: boolean;
    connectionStatus: 'disconnected' | 'connecting' | 'connected' | 'error';
    socket: Socket | null;
    subscribe: (channel: string) => void;
    unsubscribe: (channel: string) => void;
    emit: (event: string, data?: any) => void;
    lastMessage: WebSocketEvent | null;
    error: string | null;
}

export const useWebSocket = (url: string): UseWebSocketReturn => {
    const [isConnected, setIsConnected] = useState(false);
    const [connectionStatus, setConnectionStatus] = useState<'disconnected' | 'connecting' | 'connected' | 'error'>('disconnected');
    const [lastMessage, setLastMessage] = useState<WebSocketEvent | null>(null);
    const [error, setError] = useState<string | null>(null);
    const socketRef = useRef<Socket | null>(null);
    const reconnectAttemptsRef = useRef(0);
    const maxReconnectAttempts = 5;

    const connect = useCallback(() => {
        if (socketRef.current?.connected) {
            return;
        }

        setConnectionStatus('connecting');
        setError(null);

        try {
            const socket = io(url, {
                transports: ['websocket', 'polling'],
                timeout: 20000,
                reconnection: true,
                reconnectionAttempts: maxReconnectAttempts,
                reconnectionDelay: 1000,
                reconnectionDelayMax: 5000,
                maxHttpBufferSize: 1e8
            });

            socketRef.current = socket;

            // Connection event handlers
            socket.on('connect', () => {
                console.log('WebSocket connected:', socket.id);
                setIsConnected(true);
                setConnectionStatus('connected');
                setError(null);
                reconnectAttemptsRef.current = 0;
            });

            socket.on('disconnect', (reason) => {
                console.log('WebSocket disconnected:', reason);
                setIsConnected(false);
                setConnectionStatus('disconnected');

                if (reason === 'io server disconnect') {
                    // Server initiated disconnect, don't auto-reconnect
                    setError('Server disconnected. Please refresh the page.');
                }
            });

            socket.on('connect_error', (err) => {
                console.error('WebSocket connection error:', err);
                setIsConnected(false);
                setConnectionStatus('error');
                setError(`Connection failed: ${err.message}`);

                reconnectAttemptsRef.current++;
                if (reconnectAttemptsRef.current >= maxReconnectAttempts) {
                    setError('Failed to connect after multiple attempts. Please check your connection.');
                }
            });

            socket.on('reconnect', (attemptNumber) => {
                console.log('WebSocket reconnected after', attemptNumber, 'attempts');
                setError(null);
                reconnectAttemptsRef.current = 0;
            });

            socket.on('reconnect_error', (err) => {
                console.error('WebSocket reconnection error:', err);
                setError(`Reconnection failed: ${err.message}`);
            });

            // Dashboard-specific events
            socket.on('test:started', (event: WebSocketEvent) => {
                setLastMessage(event);
            });

            socket.on('test:completed', (event: WebSocketEvent) => {
                setLastMessage(event);
            });

            socket.on('test:failed', (event: WebSocketEvent) => {
                setLastMessage(event);
            });

            socket.on('memory:update', (event: WebSocketEvent) => {
                setLastMessage(event);
            });

            socket.on('queue:update', (event: WebSocketEvent) => {
                setLastMessage(event);
            });

            socket.on('alert:new', (event: WebSocketEvent) => {
                setLastMessage(event);
            });

            socket.on('performance:update', (event: WebSocketEvent) => {
                setLastMessage(event);
            });

            // Initial connection acknowledgment
            socket.on('connected', (data) => {
                console.log('Dashboard connected:', data);
            });

        } catch (err) {
            console.error('Failed to create WebSocket connection:', err);
            setConnectionStatus('error');
            setError(`Failed to initialize connection: ${err instanceof Error ? err.message : 'Unknown error'}`);
        }
    }, [url]);

    const disconnect = useCallback(() => {
        if (socketRef.current) {
            socketRef.current.disconnect();
            socketRef.current = null;
            setIsConnected(false);
            setConnectionStatus('disconnected');
        }
    }, []);

    const subscribe = useCallback((channel: string) => {
        if (socketRef.current?.connected) {
            socketRef.current.emit('subscribe', channel);
            console.log('Subscribed to channel:', channel);
        }
    }, []);

    const unsubscribe = useCallback((channel: string) => {
        if (socketRef.current?.connected) {
            socketRef.current.emit('unsubscribe', channel);
            console.log('Unsubscribed from channel:', channel);
        }
    }, []);

    const emit = useCallback((event: string, data?: any) => {
        if (socketRef.current?.connected) {
            socketRef.current.emit(event, data);
        }
    }, []);

    // Initialize connection on mount
    useEffect(() => {
        connect();

        // Cleanup on unmount
        return () => {
            disconnect();
        };
    }, [connect, disconnect]);

    // Handle visibility change to manage connection
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.hidden) {
                // Page is hidden, optionally disconnect or reduce activity
            } else {
                // Page is visible, ensure connection is active
                if (!socketRef.current?.connected && connectionStatus !== 'connecting') {
                    connect();
                }
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [connect, connectionStatus]);

    return {
        isConnected,
        connectionStatus,
        socket: socketRef.current,
        subscribe,
        unsubscribe,
        emit,
        lastMessage,
        error
    };
}; 