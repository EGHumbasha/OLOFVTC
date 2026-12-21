import 'server-only';
import pg from 'pg';

const { Pool, types } = pg;
// Return DATE columns as plain 'YYYY-MM-DD' text, so no time zone can shift them.
types.setTypeParser(1082, (v) => v);

import { DATABASE_URL } from './env';

// Vercel's Neon integration sets DATABASE_URL (see lib/env.js for other names).
const connectionString = DATABASE_URL;

export const dbConfigured = Boolean(connectionString);

function makePool() {
  const local = /@(localhost|127\.0\.0\.1)(:|\/)/.test(connectionString);
  // Neon addresses carry ?sslmode=require; pg handles SSL itself below.
  let cs = connectionString;
  try {
    const u = new URL(connectionString);
    for (const k of ['sslmode', 'channel_binding', 'sslrootcert']) u.searchParams.delete(k);
    cs = u.toString();
  } catch {}
  return new Pool({
    connectionString: cs,
    ssl: local ? false : { rejectUnauthorized: false },
    max: 5,
    idleTimeoutMillis: 10_000,
  });
}

// One pool per server instance, reused across requests (and hot reloads in dev).
const g = globalThis;
function pool() {
  if (!dbConfigured) throw new Error('DATABASE_URL is not set. Connect a Postgres database in Vercel.');
  if (!g.__olfPool) g.__olfPool = makePool();
  return g.__olfPool;
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS admin_users (
  id                   SERIAL PRIMARY KEY,
  email                TEXT NOT NULL UNIQUE,
  password_hash        TEXT NOT NULL,
  role                 TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('superadmin','admin')),
  is_active            BOOLEAN NOT NULL DEFAULT TRUE,
  must_change_password BOOLEAN NOT NULL DEFAULT FALSE,
  created_at           TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS events (
  id          SERIAL PRIMARY KEY,
  title       TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  image_url   TEXT,
  event_date  DATE NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS contact_messages (
  id           SERIAL PRIMARY KEY,
  name         TEXT NOT NULL,
  email        TEXT NOT NULL,
  phone        TEXT,
  subject      TEXT NOT NULL,
  message      TEXT NOT NULL,
  is_read      BOOLEAN NOT NULL DEFAULT FALSE,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS enrollments (
  id           SERIAL PRIMARY KEY,
  first_name   TEXT NOT NULL,
  last_name    TEXT NOT NULL,
  email        TEXT NOT NULL,
  phone        TEXT NOT NULL,
  dob          DATE,
  gender       TEXT,
  course       TEXT NOT NULL,
  address      TEXT NOT NULL,
  is_read      BOOLEAN NOT NULL DEFAULT FALSE,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id            SERIAL PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  subscribed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS gallery_images (
  id          SERIAL PRIMARY KEY,
  url         TEXT NOT NULL,
  category    TEXT NOT NULL,
  uploaded_by INTEGER,
  uploaded_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS site_settings (
  key        TEXT PRIMARY KEY,
  value      TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS password_resets (
  token_hash TEXT PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL
);
CREATE TABLE IF NOT EXISTS login_attempts (
  id           SERIAL PRIMARY KEY,
  ip           TEXT NOT NULL,
  attempted_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS login_attempts_ip_time ON login_attempts (ip, attempted_at);
CREATE TABLE IF NOT EXISTS app_secrets (
  name  TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
`;

let ready = g.__olfSchemaReady || null;

async function ensureSchema() {
  if (!ready) {
    ready = (async () => {
      const client = await pool().connect();
      try {
        // An advisory lock keeps two cold starts from creating tables at once.
        await client.query('SELECT pg_advisory_lock(424242)');
        await client.query(SCHEMA);
        await seedFirstAdmin(client);
      } finally {
        await client.query('SELECT pg_advisory_unlock(424242)').catch(() => {});
        client.release();
      }
    })().catch((err) => {
      ready = null;
      g.__olfSchemaReady = null;
      throw err;
    });
    g.__olfSchemaReady = ready;
  }
  return ready;
}

// Values pasted into Vercel sometimes carry spaces or quotes around them.
const clean = (v) => String(v || '').trim().replace(/^(["'])(.*)\1$/, '$2').trim();
export function adminEnv() {
  return { email: clean(process.env.ADMIN_EMAIL).toLowerCase(), password: clean(process.env.ADMIN_PASSWORD) };
}

// The first main administrator comes from ADMIN_EMAIL / ADMIN_PASSWORD.
// Until someone has finished signing in for the first time (chosen their own
// password), the account follows those two settings, so a typo in either can
// be fixed in Vercel and redeployed. After that they are ignored.
async function seedFirstAdmin(client) {
  const { email, password } = adminEnv();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) return;
  const { rows } = await client.query('SELECT COUNT(*)::int AS n FROM admin_users WHERE NOT must_change_password');
  if (rows[0].n > 0) return;
  const bcrypt = (await import('bcryptjs')).default;
  const existing = await client.query('SELECT id, password_hash FROM admin_users WHERE email = $1', [email]);
  if (existing.rows[0] && (await bcrypt.compare(password, existing.rows[0].password_hash))) return;
  const hash = await bcrypt.hash(password, 12);
  await client.query(
    `INSERT INTO admin_users (email, password_hash, role, must_change_password, is_active)
     VALUES ($1, $2, 'superadmin', TRUE, TRUE)
     ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash, role = 'superadmin', is_active = TRUE, must_change_password = TRUE`,
    [email, hash]
  );
}

// What the sign-in page should say about setup. Never shows secret values.
export async function setupStatus() {
  if (!dbConfigured) return { state: 'no_db' };
  try {
    const r = await one(`SELECT COUNT(*)::int AS n FROM admin_users WHERE is_active`);
    if (r.n > 0) return { state: 'ok' };
    const { email, password } = adminEnv();
    let reason = '';
    if (!email && !password) reason = 'ADMIN_EMAIL and ADMIN_PASSWORD are not set.';
    else if (!email) reason = 'ADMIN_EMAIL is not set.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) reason = 'ADMIN_EMAIL is not a valid email address.';
    else if (!password) reason = 'ADMIN_PASSWORD is not set.';
    else if (password.length < 8) reason = `ADMIN_PASSWORD is only ${password.length} characters; it needs at least 8.`;
    return { state: 'no_admin', reason };
  } catch (err) {
    return { state: 'db_error', reason: String(err.code || err.message || 'unknown error').slice(0, 160) };
  }
}

export async function query(text, params = []) {
  await ensureSchema();
  return pool().query(text, params);
}

export async function one(text, params = []) {
  const { rows } = await query(text, params);
  return rows[0] || null;
}

export async function many(text, params = []) {
  const { rows } = await query(text, params);
  return rows;
}
