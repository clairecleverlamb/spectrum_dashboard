"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimiter = void 0;
const logger_1 = require("../utils/logger");
class RateLimiter {
    constructor(config = {}) {
        this.requests = new Map();
        this.middleware = (req, res, next) => {
            const clientId = this.getClientId(req);
            const now = Date.now();
            const windowStart = now - this.config.windowMs;
            let clientRequests = this.requests.get(clientId) || [];
            clientRequests = clientRequests.filter(timestamp => timestamp > windowStart);
            if (clientRequests.length >= this.config.maxRequests) {
                logger_1.logger.warn(`Rate limit exceeded for client: ${clientId}`, {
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
            clientRequests.push(now);
            this.requests.set(clientId, clientRequests);
            res.set({
                'X-RateLimit-Limit': this.config.maxRequests.toString(),
                'X-RateLimit-Remaining': (this.config.maxRequests - clientRequests.length).toString(),
                'X-RateLimit-Reset': new Date(now + this.config.windowMs).toISOString()
            });
            next();
        };
        this.config = {
            windowMs: 15 * 60 * 1000,
            maxRequests: 100,
            skipSuccessfulRequests: false,
            skipFailedRequests: false,
            ...config
        };
        setInterval(() => {
            this.cleanup();
        }, 60000);
    }
    getClientId(req) {
        return req.ip || 'unknown';
    }
    cleanup() {
        const now = Date.now();
        const windowStart = now - this.config.windowMs;
        for (const [clientId, timestamps] of this.requests.entries()) {
            const validTimestamps = timestamps.filter(ts => ts > windowStart);
            if (validTimestamps.length === 0) {
                this.requests.delete(clientId);
            }
            else {
                this.requests.set(clientId, validTimestamps);
            }
        }
        logger_1.logger.debug(`Rate limiter cleanup: ${this.requests.size} active clients`);
    }
    getStats() {
        return {
            activeClients: this.requests.size,
            totalRequests: Array.from(this.requests.values()).reduce((sum, reqs) => sum + reqs.length, 0),
            config: this.config,
            timestamp: new Date().toISOString()
        };
    }
}
exports.RateLimiter = RateLimiter;
const rateLimiter = new RateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 1000,
    skipSuccessfulRequests: false,
    skipFailedRequests: false
});
exports.default = rateLimiter.middleware;
