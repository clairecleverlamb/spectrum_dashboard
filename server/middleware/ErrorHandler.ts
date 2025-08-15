import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

export interface ErrorWithStatus extends Error {
    status?: number;
    statusCode?: number;
}

export const ErrorHandler = (
    err: ErrorWithStatus,
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    // Log the error
    logger.error('Unhandled error:', {
        message: err.message,
        stack: err.stack,
        url: req.url,
        method: req.method,
        ip: req.ip,
        userAgent: req.get('User-Agent')
    });

    // Determine status code
    const statusCode = err.status || err.statusCode || 500;

    // Determine error message
    let message = 'Internal Server Error';
    if (statusCode === 400) message = 'Bad Request';
    else if (statusCode === 401) message = 'Unauthorized';
    else if (statusCode === 403) message = 'Forbidden';
    else if (statusCode === 404) message = 'Not Found';
    else if (statusCode === 429) message = 'Too Many Requests';
    else if (process.env.NODE_ENV === 'development') {
        message = err.message;
    }

    // Send error response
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

export default ErrorHandler; 