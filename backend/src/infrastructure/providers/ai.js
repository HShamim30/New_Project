import NodeCache from 'node-cache';
import { env } from '../config/env.js';

const responseCache = new NodeCache({ stdTTL: 300, checkperiod: 60 });

export const aiProviders = {
  async generate({ provider, prompt, cacheKey }) {
    if (cacheKey) {
      const cached = responseCache.get(cacheKey);
      if (cached) {
        return { response: cached, cached: true };
      }
    }
    if (!env.openAiApiKey && !env.anthropicApiKey) {
      return { response: 'AI provider not configured', cached: false };
    }
    const response = `AI response placeholder for ${provider}`;
    if (cacheKey) {
      responseCache.set(cacheKey, response);
    }
    return { response, cached: false };
  }
};
