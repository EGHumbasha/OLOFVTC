import 'server-only';
import { cache } from 'react';
import { dbConfigured, many, one } from './db';

// Public pages must still load before the database is connected, so these
// return empty results (and log) instead of throwing.
async function safe(fn, fallback) {
  if (!dbConfigured) return fallback;
  try {
    return await fn();
  } catch (err) {
    console.error('Database error:', err.message);
    return fallback;
  }
}

// Dates are compared in Zimbabwe time (CAT, UTC+2).
const TODAY = `(now() AT TIME ZONE 'Africa/Harare')::date`;

export const getEvents = cache(() =>
  safe(async () => {
    const upcoming = await many(`SELECT * FROM events WHERE event_date >= ${TODAY} ORDER BY event_date ASC, id ASC`);
    const past = await many(`SELECT * FROM events WHERE event_date < ${TODAY} ORDER BY event_date DESC, id DESC`);
    return { upcoming, past };
  }, { upcoming: [], past: [] })
);

export const getLatestEvents = (limit = 3) =>
  safe(() => many('SELECT * FROM events ORDER BY event_date DESC, id DESC LIMIT $1', [limit]), []);

export const getEvent = (id) =>
  safe(async () => {
    const ev = await one(`SELECT *, (event_date < ${TODAY}) AS is_past FROM events WHERE id = $1`, [id]);
    if (!ev) return null;
    const prev = await one('SELECT id, title FROM events WHERE id < $1 ORDER BY id DESC LIMIT 1', [id]);
    const next = await one('SELECT id, title FROM events WHERE id > $1 ORDER BY id ASC LIMIT 1', [id]);
    return { ev, prev, next };
  }, null);

export const getGallery = cache(() =>
  safe(() => many('SELECT id, url, category FROM gallery_images ORDER BY uploaded_at DESC, id DESC'), [])
);

export function formatDate(d, opts = { day: 'numeric', month: 'long', year: 'numeric' }) {
  if (!d) return '';
  const date = d instanceof Date ? d : new Date(`${String(d).slice(0, 10)}T00:00:00Z`);
  return date.toLocaleDateString('en-GB', { ...opts, timeZone: 'UTC' });
}

export function excerpt(text, n = 140) {
  const t = String(text || '').trim();
  return t.length > n ? `${t.slice(0, n).trimEnd()}…` : t;
}
