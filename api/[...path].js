import { app } from '../Backend/server.js';
import { initStorage } from '../Backend/storage.js';

let storageInitialization;

export default async function handler(req, res) {
  if (!process.env.MONGODB_URI) {
    return res.status(500).json({ error: 'MONGODB_URI must be configured for the Vercel deployment.' });
  }
  if (!process.env.AUTH_SECRET) {
    return res.status(500).json({ error: 'AUTH_SECRET must be configured for the Vercel deployment.' });
  }

  storageInitialization ??= initStorage(process.env.MONGODB_URI, { allowLocalFallback: false });
  try {
    await storageInitialization;
  } catch (error) {
    storageInitialization = undefined;
    console.error('Unable to initialize MongoDB:', error);
    return res.status(500).json({ error: 'Unable to connect to the configured database.' });
  }

  return app(req, res);
}
