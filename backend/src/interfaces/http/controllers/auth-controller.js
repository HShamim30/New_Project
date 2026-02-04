import bcrypt from 'bcryptjs';
import { UserModel } from '../../../infrastructure/db/models/user.js';
import { SessionModel } from '../../../infrastructure/db/models/session.js';
import { signAccessToken, signRefreshToken } from '../../../utils/jwt.js';

const buildSessionResponse = (user, session) => ({
  user: { id: user._id, email: user.email, profile: user.profile },
  session: {
    accessToken: signAccessToken({ sub: user._id.toString(), email: user.email }),
    refreshToken: signRefreshToken({ sub: user._id.toString(), sessionId: session._id.toString() })
  }
});

export const register = async (req, res, next) => {
  try {
    const { email, password, deviceId, fingerprint } = req.body;
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await UserModel.create({ email, passwordHash });
    const session = await SessionModel.create({
      userId: user._id,
      refreshToken: 'pending',
      deviceId,
      fingerprint,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });
    const response = buildSessionResponse(user, session);
    session.refreshToken = response.session.refreshToken;
    await session.save();
    res.status(201).json(response);
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password, deviceId, fingerprint } = req.body;
    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'InvalidCredentials' });
    }
    const matches = await bcrypt.compare(password, user.passwordHash);
    if (!matches) {
      return res.status(401).json({ error: 'InvalidCredentials' });
    }
    const session = await SessionModel.create({
      userId: user._id,
      refreshToken: 'pending',
      deviceId,
      fingerprint,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });
    const response = buildSessionResponse(user, session);
    session.refreshToken = response.session.refreshToken;
    await session.save();
    res.json(response);
  } catch (error) {
    next(error);
  }
};
