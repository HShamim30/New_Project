# API Documentation

Base URL: `/api/v1`

## Health
- `GET /health`

## Auth
- `POST /auth/register` { email, password, deviceId, fingerprint }
- `POST /auth/login` { email, password, deviceId, fingerprint }

## Tasks
- `GET /tasks` (requires Bearer token)
- `POST /tasks` (requires Bearer token)
