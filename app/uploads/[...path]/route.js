import { readFile } from 'node:fs/promises';
import path from 'node:path';

// Serves photos saved to public/uploads when running without Vercel Blob
// (local use). `next start` only serves public files that existed at build time.
const TYPES = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp' };
const ROOT = path.join(process.cwd(), 'public', 'uploads');

export async function GET(_req, { params }) {
  const parts = (await params).path || [];
  if (!parts.every((p) => /^[\w.-]+$/.test(p) && !p.startsWith('.'))) return new Response('Not found', { status: 404 });
  const file = path.join(ROOT, ...parts);
  const type = TYPES[path.extname(file).slice(1).toLowerCase()];
  if (!type || !file.startsWith(ROOT + path.sep)) return new Response('Not found', { status: 404 });
  try {
    return new Response(await readFile(file), { headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
