import express from 'express';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import morgan from 'morgan';
import csrf from 'csurf';
import { securityMiddleware } from './interfaces/http/middlewares/security.js';
import { router } from './interfaces/http/routes/index.js';
import { errorHandler } from './interfaces/http/middlewares/error-handler.js';

export const createApp = () => {
  const app = express();
  app.use(express.json({ limit: '2mb' }));
  app.use(cookieParser());
  app.use(compression());
  app.use(morgan('dev'));
  securityMiddleware.forEach((middleware) => app.use(middleware));

  app.use(csrf({ cookie: true }));
  app.get('/api/v1/csrf', (req, res) => {
    res.json({ csrfToken: req.csrfToken() });
  });

  app.use('/api/v1', router);
  app.use(errorHandler);

  return app;
};
