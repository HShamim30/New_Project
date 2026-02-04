# Security Documentation

## Auth Security
- Refresh token rotation with session records.
- Device fingerprinting in sessions and user devices.
- Suspicious login detection via IP/device mismatch (planned).

## API Security
- Helmet secure headers.
- Rate limiting per IP.
- XSS sanitization middleware.
- CSRF protection ready for cookie-based auth.

## Data Security
- bcrypt password hashing.
- Sensitive data encryption ready via KMS or envelope encryption.

## Monitoring
- Winston logs.
- Sentry-ready environment variable for error tracking.
- Audit log fields in analytics and sessions.
