import { logger } from '../../../infrastructure/config/logger.js';

export const errorHandler = (err, req, res, next) => {
  logger.error('API error', { message: err.message, stack: err.stack });
  res.status(err.status || 500).json({
    error: 'InternalServerError',
    message: err.message || 'Something went wrong'
  });
};
