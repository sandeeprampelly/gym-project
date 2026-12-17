import 'dotenv/config';
import express from 'express';
import { pathToFileURL } from 'node:url';
import {
  createAuthToken,
  hashPassword,
  sanitizeUser,
  verifyAuthToken,
  verifyPassword,
} from './auth.js';
import {
  createContact,
  createMembership,
  createUser,
  findUserByEmail,
  findUserById,
  getStorageMode,
  initStorage,
  updateUserFitnessProfile,
} from './storage.js';

export const app = express();
const PORT = Number(process.env.PORT) || 3001;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ironfit';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.use(express.json({ limit: '1mb' }));

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', process.env.CORS_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  return next();
});

async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const payload = verifyAuthToken(token);

  if (!payload) {
    return res.status(401).json({ error: 'Authentication required. Please log in.' });
  }

  const user = await findUserById(payload.sub);
  if (!user) {
    return res.status(401).json({ error: 'Account not found. Please log in again.' });
  }

  req.user = user;
  return next();
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    status: 'ok',
    storage: getStorageMode(),
  });
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    const programInterest = String(req.body?.programInterest || 'Strength Training').trim();
    const goal = String(req.body?.goal || 'muscle').trim();
    const experience = String(req.body?.experience || 'beginner').trim();

    if (name.length < 2 || name.length > 100) {
      return res.status(400).json({ error: 'Please enter a valid name (2-100 characters).' });
    }
    if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists. Please log in.' });
    }

    const passwordHash = hashPassword(password);
    const user = await createUser({
      name,
      email,
      passwordHash,
      programInterest,
      fitnessProfile: {
        goal,
        experience,
        daysPerWeek: 4,
        weightKg: 70,
        heightCm: 175,
        age: 24,
        completedSteps: [],
      },
    });

    await createMembership({ name, email, programInterest });

    const token = createAuthToken(user);
    return res.status(201).json({
      message: 'Account created successfully.',
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error('Register error:', error);
    return res.status(500).json({ error: 'Unable to register account right now.' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    if (!EMAIL_PATTERN.test(email) || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = await findUserByEmail(email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = createAuthToken(user);
    return res.json({
      message: 'Logged in successfully.',
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ error: 'Unable to log in right now.' });
  }
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  return res.json({ user: sanitizeUser(req.user) });
});

app.put('/api/auth/profile', requireAuth, async (req, res) => {
  try {
    const allowedGoals = ['muscle', 'fatloss', 'strength', 'recomp'];
    const allowedExperience = ['beginner', 'intermediate', 'advanced'];

    const incoming = req.body?.fitnessProfile || req.body || {};
    const updates = {};

    if (allowedGoals.includes(incoming.goal)) updates.goal = incoming.goal;
    if (allowedExperience.includes(incoming.experience)) updates.experience = incoming.experience;
    if (Number.isFinite(Number(incoming.daysPerWeek))) {
      updates.daysPerWeek = Math.min(6, Math.max(2, Number(incoming.daysPerWeek)));
    }
    if (Number.isFinite(Number(incoming.weightKg))) {
      updates.weightKg = Math.min(250, Math.max(30, Number(incoming.weightKg)));
    }
    if (Number.isFinite(Number(incoming.heightCm))) {
      updates.heightCm = Math.min(240, Math.max(120, Number(incoming.heightCm)));
    }
    if (Number.isFinite(Number(incoming.age))) {
      updates.age = Math.min(90, Math.max(14, Number(incoming.age)));
    }
    if (Array.isArray(incoming.completedSteps)) {
      updates.completedSteps = incoming.completedSteps.map(String).slice(0, 20);
    }

    const updatedUser = await updateUserFitnessProfile(req.user.id, updates);
    if (!updatedUser) {
      return res.status(404).json({ error: 'Account not found.' });
    }

    return res.json({
      message: 'Fitness profile saved.',
      user: sanitizeUser(updatedUser),
    });
  } catch (error) {
    console.error('Profile update error:', error);
    return res.status(500).json({ error: 'Unable to update fitness profile.' });
  }
});

app.post('/api/memberships', async (req, res) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const programInterest = String(req.body?.programInterest || '').trim();

    if (!name || !EMAIL_PATTERN.test(email) || !programInterest) {
      return res.status(400).json({ error: 'Name, valid email, and program interest are required.' });
    }

    const membership = await createMembership({ name, email, programInterest });
    return res.status(201).json({ message: 'Membership inquiry saved.', membership });
  } catch (error) {
    console.error('Membership error:', error);
    return res.status(500).json({ error: 'Unable to save membership inquiry.' });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const message = String(req.body?.message || '').trim();

    if (name.length < 2 || !EMAIL_PATTERN.test(email) || message.length < 3) {
      return res.status(400).json({ error: 'Please provide your name, a valid email, and a message.' });
    }

    const contact = await createContact({ name, email, message });
    return res.status(201).json({ message: 'Message sent successfully.', contact });
  } catch (error) {
    console.error('Contact error:', error);
    return res.status(500).json({ error: 'Unable to send message right now.' });
  }
});

export async function startServer() {
  const mode = await initStorage(MONGODB_URI);
  app.listen(PORT, () => {
    console.log(`IronFit Elite API running on http://localhost:${PORT} (storage: ${mode})`);
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  startServer().catch((error) => {
    console.error('Unable to start IronFit Elite API:', error);
    process.exitCode = 1;
  });
}
