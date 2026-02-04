import { createApp } from './app.js';
import { connectMongo } from './infrastructure/db/mongo.js';
import { connectRedis } from './infrastructure/cache/redis.js';
import { env } from './infrastructure/config/env.js';
import { logger } from './infrastructure/config/logger.js';

const bootstrap = async () => {
  await connectMongo();
  await connectRedis();
  const app = createApp();
  app.listen(env.port, () => {
    logger.info(`API server running on port ${env.port}`);
  });
};

bootstrap().catch((error) => {
  logger.error('Failed to bootstrap application', { error });
  process.exit(1);
});
