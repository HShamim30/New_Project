import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    stripeCustomerId: { type: String },
    stripeSubscriptionId: { type: String },
    status: { type: String, default: 'free' },
    tier: { type: String, default: 'free' },
    currentPeriodEnd: { type: Date }
  },
  { timestamps: true }
);

export const SubscriptionModel = mongoose.model('Subscription', subscriptionSchema);
