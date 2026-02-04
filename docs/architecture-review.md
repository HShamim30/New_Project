# Architecture Risks & Improvements

## Risks
1. **Global latency**: Single-region deployment risks high TTFB and AI latency.
2. **AI cost overrun**: Unbounded token usage and cache misses can spike costs.
3. **Session abuse**: Weak device tracking could enable session hijacking.
4. **Data growth**: Analytics and AI logs can bloat storage without retention.
5. **Event backlog**: Without a queue, async workloads can block the API.

## Improvements
1. **Multi-region edge routing** with region-aware Redis and Mongo read replicas.
2. **Token budget enforcement** by tier with usage metering and cache-first responses.
3. **Session fingerprinting** + refresh rotation and anomaly detection.
4. **Data lifecycle policies** for analytics and AI usage records.
5. **Event-driven queue** (BullMQ or Cloud Tasks) for AI processing and notifications.
