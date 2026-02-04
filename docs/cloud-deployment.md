# Cloud Deployment Guide

## Recommended Stack
- Vercel or Netlify for frontend SSR.
- AWS ECS/Fargate or GCP Cloud Run for API.
- MongoDB Atlas multi-region.
- Redis via Upstash or AWS ElastiCache.

## Steps
1. Provision MongoDB Atlas with multi-region replicas.
2. Deploy API container with autoscaling and health checks.
3. Configure Redis with TLS.
4. Deploy frontend with SSR and CDN caching.
5. Set up observability (Sentry + logs + metrics).
