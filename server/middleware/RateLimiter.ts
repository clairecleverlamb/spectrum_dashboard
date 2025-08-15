import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

interface RateLimitConfig {
    windowMs: number;
    maxRequests: number;
    skipSuccessfulRequests: boolean;
    skipFailedRequests: boolean;
}

class RateLimiter {
    private requests: Map<string, number[]> = new Map();
    private config: RateLimitConfig;

    constructor(config: Partial<RateLimitConfig> = {}) {
        this.config = {
            windowMs: 15 * 60 * 1000, // 15 minutes
            maxRequests: 100, // 100 requests per window
            skipSuccessfulRequests: false,
            skipFailedRequests: false,
            ...config
        };

        // Clean up old entries every minute
        setInterval(() => {
            this.cleanup();
        }, 60000);
    }

    middleware = (req: Request, res: Response, next: NextFunction): void => {
        const clientId = this.getClientId(req);
        const now = Date.now();
        const windowStart = now - this.config.windowMs;

        // Get existing requests for this client
        let clientRequests = this.requests.get(clientId) || [];

        // Remove requests outside the current window
        clientRequests = clientRequests.filter(timestamp => timestamp > windowStart);

        // Check if limit exceeded
        if (clientRequests.length >= this.config.maxRequests) {
            logger.warn(`Rate limit exceeded for client: ${clientId}`, {
                ip: req.ip,
                userAgent: req.get('User-Agent'),
                url: req.url,
                requestCount: clientRequests.length
            });

            res.status(429).json({
                success: false,
                error: {
                    message: 'Too Many Requests',
                    retryAfter: Math.ceil(this.config.windowMs / 1000),
                    timestamp: new Date().toISOString()
                }
            });
            return;
        }

        // Add current request
        clientRequests.push(now);
        this.requests.set(clientId, clientRequests);

        // Add rate limit headers
        res.set({
            'X-RateLimit-Limit': this.config.maxRequests.toString(),
            'X-RateLimit-Remaining': (this.config.maxRequests - clientRequests.length).toString(),
            'X-RateLimit-Reset': new Date(now + this.config.windowMs).toISOString()
        });

        next();
    };

    private getClientId(req: Request): string {
        // Use IP address as client identifier
        // In production, you might want to use user ID or API key
        return req.ip || 'unknown';
    }

    private cleanup(): void {
        const now = Date.now();
        const windowStart = now - this.config.windowMs;

        for (const [clientId, timestamps] of this.requests.entries()) {
            const validTimestamps = timestamps.filter(ts => ts > windowStart);

            if (validTimestamps.length === 0) {
                this.requests.delete(clientId);
            } else {
                this.requests.set(clientId, validTimestamps);
            }
        }

        logger.debug(`Rate limiter cleanup: ${this.requests.size} active clients`);
    }

    getStats(): any {
        return {
            activeClients: this.requests.size,
            totalRequests: Array.from(this.requests.values()).reduce((sum, reqs) => sum + reqs.length, 0),
            config: this.config,
            timestamp: new Date().toISOString()
        };
    }
}

// Create and export rate limiter instance
const rateLimiter = new RateLimiter({
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 1000, // 1000 requests per window for dashboard API
    skipSuccessfulRequests: false,
    skipFailedRequests: false
});

export default rateLimiter.middleware;
export { RateLimiter }; 