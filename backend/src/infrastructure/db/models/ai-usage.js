import mongoose from 'mongoose';

const aiUsageSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    provider: { type: String, enum: ['openai', 'anthropic'], required: true },
    promptVersion: { type: String, required: true },
    tokensUsed: { type: Number, default: 0 },
    costUsd: { type: Number, default: 0 },
    cached: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const AiUsageModel = mongoose.model('AiUsage', aiUsageSchema);
