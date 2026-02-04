import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';

export const connectMongo = async () => {
  try {
    await mongoose.connect(env.mongoUri, {
      autoIndex: true
    });
    logger.info('MongoDB connected');
  } catch (error) {
    logger.error('MongoDB connection error', { error });
    throw error;
  }
};
