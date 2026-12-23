import crypto from 'node:crypto';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Ephemeral HMAC signing key when SESSION_SECRET is unset (kept strictly in memory)
const TOKEN_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;

// Existing salted SHA-256 verification digest matching the client admin gate
const ADMIN_SALT = 'rk_admin_v1:';
const FALLBACK_DIGEST_HEX =
  '56cf8fb024266af64a2d063b0fa1f27473bdcf737c7391f57c2c7440bf498a60';

const DATA_DIR = path.resolve(__dirname, 'data');
const SUBMISSIONS_FILE = path.resolve(DATA_DIR, 'submissions.json');
const MAX_SUBMISSIONS = 500;

const ALLOWED_TYPES = ['شكوى', 'طلب خدمة', 'اقتراح', 'استفسار'] as const;
const ALLOWED_ROLES = ['مقيم في المحافظة', 'زائر', 'طالب', 'معلم'] as const;
const ALLOWED_STATUSES = ['جديد', 'تمت المراجعة', 'مكتمل'] as const;
const VALID_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;

interface StoredSubmission {
  id: string;
  type: (typeof ALLOWED_TYPES)[number];
  subject: string;
  details: string;
  senderRole: (typeof ALLOWED_ROLES)[number];
  rating: number;
  status: (typeof ALLOWED_STATUSES)[number];
  createdAt: string;
  updatedAt: string;
}

function ensureDataDir(): void {
  if (!SUBMISSIONS_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid submissions storage path');
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readSubmissions(): StoredSubmission[] {
  ensureDataDir();
  if (!fs.existsSync(SUBMISSIONS_FILE)) return [];
  try {
    const raw = fs.readFileSync(SUBMISSIONS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredSubmission[]) : [];
  } catch {
    return [];
  }
}

function writeSubmissions(items: StoredSubmission[]): void {
  ensureDataDir();
  const bounded = items.slice(0, MAX_SUBMISSIONS);
  const tmpFile = path.resolve(DATA_DIR, `submissions.${crypto.randomBytes(4).toString('hex')}.tmp`);
  if (!tmpFile.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temp path');
  }
  fs.writeFileSync(tmpFile, JSON.stringify(bounded, null, 2), 'utf8');
  fs.renameSync(tmpFile, SUBMISSIONS_FILE);
}

function sha256Buffer(value: string): Buffer {
  return crypto.createHash('sha256').update(value, 'utf8').digest();
}

function verifyPasscodeServer(input: string): boolean {
  const trimmed = input.trim();
  if (!trimmed || trimmed.length > 128) return false;
  const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
  if (envPasscode) {
    return crypto.timingSafeEqual(sha256Buffer(trimmed), sha256Buffer(envPasscode));
  }
  const actualDigest = sha256Buffer(ADMIN_SALT + trimmed);
  const expectedDigest = Buffer.from(FALLBACK_DIGEST_HEX, 'hex');
  if (actualDigest.length !== expectedDigest.length) return false;
  return crypto.timingSafeEqual(actualDigest, expectedDigest);
}

function signAdminToken(): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + TOKEN_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ role: 'admin', exp: expiresAt }), 'utf8').toString(
    'base64url'
  );
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

function verifyAdminToken(authHeader: string | undefined): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;
  const expectedSig = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

// Simple in-memory rate limit for failed admin unlock attempts
const unlockAttempts = new Map<string, { count: number; resetAt: number }>();
const MAX_UNLOCK_FAILS = 8;
const UNLOCK_WINDOW_MS = 10 * 60 * 1000;

function isUnlockRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = unlockAttempts.get(ip);
  if (!entry) return false;
  if (now > entry.resetAt) {
    unlockAttempts.delete(ip);
    return false;
  }
  return entry.count >= MAX_UNLOCK_FAILS;
}

function recordUnlockFailure(ip: string): void {
  const now = Date.now();
  const entry = unlockAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    unlockAttempts.set(ip, { count: 1, resetAt: now + UNLOCK_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

// Live Weather cache for Riyad Al-Khabra (26.0686°N, 43.5413°E)
const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=26.0686&longitude=43.5413&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,is_day&timezone=Asia%2FRiyadh';
const WEATHER_CACHE_TTL_MS = 15 * 60 * 1000;
const WEATHER_FORCE_COOLDOWN_MS = 30 * 1000;

interface WeatherCacheEntry {
  data: {
    tempC: number;
    humidity: number;
    windKmh: number;
    weatherCode: number;
    isDay: boolean;
    updatedAt: string;
    city: string;
  };
  fetchedAt: number;
}

let weatherCache: WeatherCacheEntry | null = null;

async function fetchLiveWeather(force = false): Promise<WeatherCacheEntry['data']> {
  const now = Date.now();
  if (weatherCache) {
    const age = now - weatherCache.fetchedAt;
    if ((!force && age < WEATHER_CACHE_TTL_MS) || (force && age < WEATHER_FORCE_COOLDOWN_MS)) {
      return weatherCache.data;
    }
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch(WEATHER_URL, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      throw new Error(`Weather API status ${response.status}`);
    }
    const json = (await response.json()) as {
      current?: {
        temperature_2m?: number;
        relative_humidity_2m?: number;
        wind_speed_10m?: number;
        weather_code?: number;
        is_day?: number;
      };
    };
    const current = json?.current;
    if (!current || typeof current.temperature_2m !== 'number') {
      throw new Error('Malformed weather payload');
    }
    const data: WeatherCacheEntry['data'] = {
      tempC: Math.round(current.temperature_2m),
      humidity: typeof current.relative_humidity_2m === 'number' ? Math.round(current.relative_humidity_2m) : 0,
      windKmh: typeof current.wind_speed_10m === 'number' ? Math.round(current.wind_speed_10m) : 0,
      weatherCode: typeof current.weather_code === 'number' ? current.weather_code : 0,
      isDay: current.is_day !== 0,
      updatedAt: new Date().toISOString(),
      city: 'رياض الخبراء',
    };
    weatherCache = { data, fetchedAt: now };
    return data;
  } catch (err) {
    if (weatherCache) return weatherCache.data;
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({ ok: true });
  });

  // Live weather proxy for Riyad Al-Khabra
  app.get('/api/weather', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    try {
      const force = req.query.refresh === '1';
      const data = await fetchLiveWeather(force);
      return res.json(data);
    } catch {
      return res.status(502).json({ error: 'Weather service unavailable' });
    }
  });

  // Public submission creation (strictly validated against blueprint bounds)
  app.post('/api/submissions', (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const body = (req.body ?? {}) as Record<string, unknown>;
    const rawType = typeof body.type === 'string' ? body.type.trim() : '';
    const rawRole = typeof body.senderRole === 'string' ? body.senderRole.trim() : '';
    const rawSubject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const rawDetails = typeof body.details === 'string' ? body.details.trim() : '';
    const rawRating = Number(body.rating);

    if (!ALLOWED_TYPES.includes(rawType as (typeof ALLOWED_TYPES)[number])) {
      return res.status(400).json({ error: 'Invalid submission type' });
    }
    if (!ALLOWED_ROLES.includes(rawRole as (typeof ALLOWED_ROLES)[number])) {
      return res.status(400).json({ error: 'Invalid sender role' });
    }
    if (rawSubject.length < 3 || rawSubject.length > 160) {
      return res.status(400).json({ error: 'Subject must be 3-160 characters' });
    }
    if (rawDetails.length < 10 || rawDetails.length > 2000) {
      return res.status(400).json({ error: 'Details must be 10-2000 characters' });
    }
    if (!Number.isInteger(rawRating) || rawRating < 1 || rawRating > 5) {
      return res.status(400).json({ error: 'Rating must be an integer 1-5' });
    }

    const nowIso = new Date().toISOString();
    const record: StoredSubmission = {
      id: `sub-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`,
      type: rawType as (typeof ALLOWED_TYPES)[number],
      subject: rawSubject,
      details: rawDetails,
      senderRole: rawRole as (typeof ALLOWED_ROLES)[number],
      rating: rawRating,
      status: 'جديد',
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    try {
      const current = readSubmissions();
      writeSubmissions([record, ...current]);
      return res.status(201).json(record);
    } catch (err) {
      console.error('Failed to save submission:', err);
      return res.status(500).json({ error: 'Failed to save submission' });
    }
  });

  // Server-side admin passcode unlock -> returns in-memory Bearer token
  app.post('/api/admin/unlock', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const ip = req.ip || 'unknown';
    if (isUnlockRateLimited(ip)) {
      return res.status(429).json({ error: 'Too many attempts. Please wait and try again.' });
    }

    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    if (!verifyPasscodeServer(passcode)) {
      recordUnlockFailure(ip);
      await new Promise((r) => setTimeout(r, 350));
      return res.status(401).json({ error: 'Invalid passcode' });
    }

    unlockAttempts.delete(ip);
    const { token, expiresAt } = signAdminToken();
    return res.json({ token, expiresAt });
  });

  const requireAdmin: express.RequestHandler = (req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    if (!verifyAdminToken(req.headers.authorization)) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    return next();
  };

  app.get('/api/admin/submissions', requireAdmin, (_req, res) => {
    try {
      const items = readSubmissions().sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      return res.json({ items });
    } catch (err) {
      console.error('Failed to read submissions:', err);
      return res.status(500).json({ error: 'Failed to read submissions' });
    }
  });

  app.patch('/api/admin/submissions/:id', requireAdmin, (req, res) => {
    const id = req.params.id;
    if (!VALID_ID_RE.test(id)) {
      return res.status(400).json({ error: 'Invalid submission id' });
    }
    const status = typeof req.body?.status === 'string' ? req.body.status.trim() : '';
    if (!ALLOWED_STATUSES.includes(status as (typeof ALLOWED_STATUSES)[number])) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    try {
      const items = readSubmissions();
      const idx = items.findIndex((item) => item.id === id);
      if (idx === -1) {
        return res.status(404).json({ error: 'Submission not found' });
      }
      const updated: StoredSubmission = {
        ...items[idx],
        status: status as (typeof ALLOWED_STATUSES)[number],
        updatedAt: new Date().toISOString(),
      };
      items[idx] = updated;
      writeSubmissions(items);
      return res.json(updated);
    } catch (err) {
      console.error('Failed to update submission:', err);
      return res.status(500).json({ error: 'Failed to update submission' });
    }
  });

  app.delete('/api/admin/submissions/:id', requireAdmin, (req, res) => {
    const id = req.params.id;
    if (!VALID_ID_RE.test(id)) {
      return res.status(400).json({ error: 'Invalid submission id' });
    }

    try {
      const items = readSubmissions();
      const next = items.filter((item) => item.id !== id);
      if (next.length === items.length) {
        return res.status(404).json({ error: 'Submission not found' });
      }
      writeSubmissions(next);
      return res.json({ ok: true });
    } catch (err) {
      console.error('Failed to delete submission:', err);
      return res.status(500).json({ error: 'Failed to delete submission' });
    }
  });

  app.all('/api/*', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(404).json({ error: 'API route not found' });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
