import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import xss from 'xss-clean';
import { env } from '../../../infrastructure/config/env.js';

export const securityMiddleware = [
  helmet(),
  cors({
    origin: env.clientUrl,
    credentials: true
  }),
  xss(),
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: 'draft-7',
    legacyHeaders: false
  })
];
