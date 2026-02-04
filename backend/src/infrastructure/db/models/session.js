import mongoose from 'mongoose';

const sessionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    refreshToken: { type: String, required: true },
    deviceId: { type: String, required: true },
    fingerprint: { type: String, required: true },
    ipAddress: { type: String },
    userAgent: { type: String },
    expiresAt: { type: Date, required: true }
  },
  { timestamps: true }
);

export const SessionModel = mongoose.model('Session', sessionSchema);
