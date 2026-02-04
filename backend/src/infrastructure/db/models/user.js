import mongoose from 'mongoose';

const deviceSchema = new mongoose.Schema({
  deviceId: { type: String, required: true },
  fingerprint: { type: String, required: true },
  lastActiveAt: { type: Date, default: Date.now },
  ipAddress: { type: String }
});

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    passwordHash: { type: String, required: true },
    emailVerified: { type: Boolean, default: false },
    profile: {
      goals: [{ type: String }],
      preferences: { type: Object, default: {} },
      timezone: { type: String, default: 'UTC' },
      aiPersonality: { type: Object, default: {} }
    },
    referralCode: { type: String, index: true },
    referredBy: { type: String },
    rewardStatus: { type: String, default: 'pending' },
    devices: [deviceSchema]
  },
  { timestamps: true }
);

export const UserModel = mongoose.model('User', userSchema);
