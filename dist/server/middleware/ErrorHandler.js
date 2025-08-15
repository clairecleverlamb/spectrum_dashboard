"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorHandler = void 0;
const logger_1 = require("../utils/logger");
const ErrorHandler = (err, req, res, next) => {
    logger_1.logger.error('Unhandled error:', {
        message: err.message,
        stack: err.stack,
        url: req.url,
        method: req.method,
        ip: req.ip,
        userAgent: req.get('User-Agent')
    });
    const statusCode = err.status || err.statusCode || 500;
    let message = 'Internal Server Error';
    if (statusCode === 400)
        message = 'Bad Request';
    else if (statusCode === 401)
        message = 'Unauthorized';
    else if (statusCode === 403)
        message = 'Forbidden';
    else if (statusCode === 404)
        message = 'Not Found';
    else if (statusCode === 429)
        message = 'Too Many Requests';
    else if (process.env.NODE_ENV === 'development') {
        message = err.message;
    }
    res.status(statusCode).json({
        success: false,
        error: {
            message,
            status: statusCode,
            timestamp: new Date().toISOString(),
            ...(process.env.NODE_ENV === 'development' && {
                stack: err.stack,
                details: err.message
            })
        }
    });
};
exports.ErrorHandler = ErrorHandler;
exports.default = exports.ErrorHandler;
