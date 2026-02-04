# Stripe Setup Guide

1. Create Stripe products and prices for Free and Pro tiers.
2. Save `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` in backend `.env`.
3. Configure webhook endpoint: `/api/v1/billing/webhook` (to be implemented).
4. Sync subscription state on webhook events `customer.subscription.updated` and `invoice.payment_failed`.
