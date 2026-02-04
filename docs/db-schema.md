# Database Schema Design (MongoDB)

## Users
- email (unique)
- passwordHash
- emailVerified
- profile (goals, preferences, timezone, aiPersonality)
- referralCode, referredBy, rewardStatus
- devices (deviceId, fingerprint, lastActiveAt, ipAddress)

## Sessions
- userId
- refreshToken
- deviceId
- fingerprint
- ipAddress
- userAgent
- expiresAt

## Tasks
- userId
- title
- description
- priority (low, medium, high)
- status (pending, completed)
- dueDate
- tags

## AI Usage
- userId
- provider (openai, anthropic)
- promptVersion
- tokensUsed
- costUsd
- cached

## Subscriptions
- userId
- stripeCustomerId
- stripeSubscriptionId
- status
- tier
- currentPeriodEnd
