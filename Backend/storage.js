import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOCAL_STORE_PATH = path.join(__dirname, 'data', 'store.json');

const fitnessProfileSchema = new mongoose.Schema(
  {
    goal: { type: String, default: 'muscle' },
    experience: { type: String, default: 'beginner' },
    daysPerWeek: { type: Number, default: 4 },
    weightKg: { type: Number, default: 70 },
    heightCm: { type: Number, default: 175 },
    age: { type: Number, default: 24 },
    completedSteps: { type: [String], default: [] },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
    passwordHash: { type: String, required: true },
    programInterest: { type: String, default: 'Strength Training', maxlength: 100 },
    fitnessProfile: { type: fitnessProfileSchema, default: () => ({}) },
  },
  { timestamps: true }
);

const membershipSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, lowercase: true, trim: true, maxlength: 254 },
    programInterest: { type: String, required: true, trim: true, maxlength: 100 },
  },
  { timestamps: true }
);

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, lowercase: true, trim: true, maxlength: 254 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
  },
  { timestamps: true }
);

const UserModel = mongoose.models.User || mongoose.model('User', userSchema);
const MembershipModel = mongoose.models.Membership || mongoose.model('Membership', membershipSchema);
const ContactModel = mongoose.models.Contact || mongoose.model('Contact', contactSchema);

let storageMode = 'local-file';

async function ensureLocalStore() {
  await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      memberships: Array.isArray(parsed.memberships) ? parsed.memberships : [],
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
    };
  } catch {
    const initial = { users: [], memberships: [], contacts: [] };
    await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
}

async function writeLocalStore(data) {
  await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
  await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
}

export async function initStorage(mongoUri, { allowLocalFallback = true } = {}) {
  if (mongoUri) {
    try {
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 2500 });
      storageMode = 'mongodb';
      return storageMode;
    } catch (error) {
      if (!allowLocalFallback) {
        throw error;
      }
      console.warn(`MongoDB unavailable (${error.message}). Using local JSON store at ${LOCAL_STORE_PATH}.`);
    }
  }
  if (!allowLocalFallback) {
    throw new Error('MONGODB_URI is required when local file storage is unavailable.');
  }
  await ensureLocalStore();
  storageMode = 'local-file';
  return storageMode;
}

export function getStorageMode() {
  return storageMode;
}

export async function findUserByEmail(email) {
  const normalized = email.trim().toLowerCase();
  if (storageMode === 'mongodb') {
    const doc = await UserModel.findOne({ email: normalized }).lean();
    return doc ? { ...doc, id: String(doc._id) } : null;
  }
  const store = await ensureLocalStore();
  return store.users.find((u) => u.email === normalized) || null;
}

export async function findUserById(id) {
  if (storageMode === 'mongodb') {
    if (!mongoose.Types.ObjectId.isValid(id)) return null;
    const doc = await UserModel.findById(id).lean();
    return doc ? { ...doc, id: String(doc._id) } : null;
  }
  const store = await ensureLocalStore();
  return store.users.find((u) => u.id === id) || null;
}

export async function createUser({ name, email, passwordHash, programInterest, fitnessProfile }) {
  const normalizedEmail = email.trim().toLowerCase();
  const profile = fitnessProfile || {
    goal: 'muscle',
    experience: 'beginner',
    daysPerWeek: 4,
    weightKg: 70,
    heightCm: 175,
    age: 24,
    completedSteps: [],
  };

  if (storageMode === 'mongodb') {
    const doc = await UserModel.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      programInterest: programInterest || 'Strength Training',
      fitnessProfile: profile,
    });
    const obj = doc.toObject();
    return { ...obj, id: String(obj._id) };
  }

  const store = await ensureLocalStore();
  const newUser = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    programInterest: programInterest || 'Strength Training',
    fitnessProfile: profile,
    createdAt: new Date().toISOString(),
  };
  store.users.push(newUser);
  await writeLocalStore(store);
  return newUser;
}

export async function updateUserFitnessProfile(userId, updates) {
  if (storageMode === 'mongodb') {
    const user = await UserModel.findById(userId);
    if (!user) return null;
    user.fitnessProfile = {
      ...(user.fitnessProfile?.toObject?.() || user.fitnessProfile || {}),
      ...updates,
    };
    await user.save();
    const obj = user.toObject();
    return { ...obj, id: String(obj._id) };
  }

  const store = await ensureLocalStore();
  const index = store.users.findIndex((u) => u.id === userId);
  if (index === -1) return null;
  store.users[index] = {
    ...store.users[index],
    fitnessProfile: {
      ...(store.users[index].fitnessProfile || {}),
      ...updates,
    },
  };
  await writeLocalStore(store);
  return store.users[index];
}

export async function createMembership({ name, email, programInterest }) {
  const record = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    programInterest: programInterest.trim(),
  };

  if (storageMode === 'mongodb') {
    const doc = await MembershipModel.create(record);
    return { ...doc.toObject(), id: String(doc._id) };
  }

  const store = await ensureLocalStore();
  const newMembership = {
    id: crypto.randomUUID(),
    ...record,
    createdAt: new Date().toISOString(),
  };
  store.memberships.push(newMembership);
  await writeLocalStore(store);
  return newMembership;
}

export async function createContact({ name, email, message }) {
  const record = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    message: message.trim(),
  };

  if (storageMode === 'mongodb') {
    const doc = await ContactModel.create(record);
    return { ...doc.toObject(), id: String(doc._id) };
  }

  const store = await ensureLocalStore();
  const newContact = {
    id: crypto.randomUUID(),
    ...record,
    createdAt: new Date().toISOString(),
  };
  store.contacts.push(newContact);
  await writeLocalStore(store);
  return newContact;
}
