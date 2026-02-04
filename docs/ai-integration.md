# AI Integration Guide

- Use provider abstraction in `backend/src/infrastructure/providers/ai.js`.
- Add prompt versioning and token usage logging in AI usage model.
- Cache responses by prompt hash and user tier.
- Enforce tier limits before AI calls.
