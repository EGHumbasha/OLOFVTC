import 'server-only';
import crypto from 'node:crypto';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { one, query } from './db';

const COOKIE = 'olf_admin';
const MAX_AGE_SECONDS = 8 * 60 * 60; // a login lasts 8 hours
export const MAX_ATTEMPTS = 5;
export const LOCKOUT_MINUTES = 15;

// The signing key: SESSION_SECRET if set, otherwise a random key created once
// and kept in the database, so nothing extra has to be configured.
let secretPromise;
async function secret() {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 32) return process.env.SESSION_SECRET;
  if (!secretPromise) {
    secretPromise = (async () => {
      const fresh = crypto.randomBytes(48).toString('hex');
      await query(`INSERT INTO app_secrets (name, value) VALUES ('session', $1) ON CONFLICT (name) DO NOTHING`, [fresh]);
      const row = await one(`SELECT value FROM app_secrets WHERE name = 'session'`);
      return row.value;
    })().catch((e) => {
      secretPromise = null;
      throw e;
    });
  }
  return secretPromise;
}

const b64 = (s) => Buffer.from(s).toString('base64url');
const hmac = (key, data) => crypto.createHmac('sha256', key).update(data).digest('base64url');

// Tied to the password hash, so changing a password signs out every session.
const passwordVersion = (key, hash) => hmac(key, `pv:${hash}`).slice(0, 16);

export async function startSession(user) {
  const key = await secret();
  const payload = b64(JSON.stringify({ uid: user.id, iat: Math.floor(Date.now() / 1000), pv: passwordVersion(key, user.password_hash) }));
  const value = `${payload}.${hmac(key, payload)}`;
  (await cookies()).set(COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

// The signed-in admin for this request, or null.
export const currentAdmin = cache(async () => {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw || !raw.includes('.')) return null;
  try {
    const key = await secret();
    const [payload, sig] = raw.split('.');
    const expected = hmac(key, payload);
    if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    if (!data.uid || Date.now() / 1000 - data.iat > MAX_AGE_SECONDS) return null;
    const user = await one('SELECT * FROM admin_users WHERE id = $1', [data.uid]);
    if (!user || !user.is_active || passwordVersion(key, user.password_hash) !== data.pv) return null;
    return user;
  } catch {
    return null;
  }
});

// Use at the top of every admin page and action.
export async function requireAdmin({ superadmin = false, allowPasswordChange = false } = {}) {
  const user = await currentAdmin();
  if (!user) redirect('/admin/login');
  if (user.must_change_password && !allowPasswordChange) redirect('/admin/change-password');
  if (superadmin && user.role !== 'superadmin') redirect('/admin');
  return user;
}

// Vercel sets these headers itself, so visitors cannot fake them there.
export async function clientIp() {
  const h = await headers();
  return (h.get('x-real-ip') || (h.get('x-forwarded-for') || '').split(',')[0] || '0.0.0.0').trim();
}

// Seconds left on a lockout for this IP, or 0.
export async function lockSecondsLeft(ip) {
  const row = await one(
    `SELECT COUNT(*)::int AS n, MIN(attempted_at) AS first FROM (
       SELECT attempted_at FROM login_attempts
       WHERE ip = $1 AND attempted_at >= now() - make_interval(mins => $2)
       ORDER BY attempted_at DESC LIMIT $3) recent`,
    [ip, LOCKOUT_MINUTES, MAX_ATTEMPTS]
  );
  if (!row || row.n < MAX_ATTEMPTS) return 0;
  const until = new Date(row.first).getTime() + LOCKOUT_MINUTES * 60_000;
  return Math.max(0, Math.ceil((until - Date.now()) / 1000));
}

export async function recordFailedLogin(ip) {
  await query('INSERT INTO login_attempts (ip) VALUES ($1)', [ip]);
  await query(`DELETE FROM login_attempts WHERE attempted_at < now() - interval '1 day'`);
}

export async function clearFailedLogins(ip) {
  await query('DELETE FROM login_attempts WHERE ip = $1', [ip]);
}

// Same work whether or not the email exists, so timing does not reveal it.
const DUMMY_HASH = '$2b$12$C6UzMDM.H6dfI/f/IKcEeO0Ywz0bD8pQ8RW1QwTWh.7pZq3J6S5zS';
export async function checkPassword(user, password) {
  const bcrypt = (await import('bcryptjs')).default;
  // PHP's password_hash() writes $2y$; bcryptjs reads it as $2b$.
  const hash = user?.password_hash?.replace(/^\$2y\$/, '$2b$') || DUMMY_HASH;
  const ok = await bcrypt.compare(password, hash);
  return Boolean(user) && ok;
}

export async function hashPassword(password) {
  const bcrypt = (await import('bcryptjs')).default;
  return bcrypt.hash(password, 12);
}

export function passwordProblem(pw) {
  if (typeof pw !== 'string' || pw.length < 8) return 'Password must be at least 8 characters.';
  if (pw.length > 200) return 'Password is too long.';
  return null;
}
