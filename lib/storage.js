import 'server-only';
import crypto from 'node:crypto';
import { BLOB_TOKEN } from './env';

// Uploaded pictures go to Vercel Blob when it is connected. Without it (on
// your own computer) they are saved in public/uploads so you can try things.
const onVercel = Boolean(process.env.VERCEL);
export const storageConfigured = Boolean(BLOB_TOKEN) || !onVercel;

const TYPES = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/gif': 'gif',
  'image/webp': 'webp',
};
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

// Check the file's first bytes, not only the type the browser claims.
function sniff(buf) {
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (buf.slice(0, 4).toString('ascii') === 'GIF8') return 'image/gif';
  if (buf.slice(0, 4).toString('ascii') === 'RIFF' && buf.slice(8, 12).toString('ascii') === 'WEBP') return 'image/webp';
  return null;
}

export async function saveImage(file, folder, prefix = 'img') {
  if (!file || typeof file === 'string' || !file.size) return { error: 'No file selected.' };
  if (file.size > MAX_UPLOAD_BYTES) return { error: 'That picture is too large (4 MB limit).' };
  const buf = Buffer.from(await file.arrayBuffer());
  const type = sniff(buf);
  if (!type) return { error: 'Only JPEG, PNG, GIF and WebP pictures can be uploaded.' };
  const safePrefix = String(prefix).toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'img';
  const name = `${folder}/${safePrefix}_${crypto.randomBytes(8).toString('hex')}.${TYPES[type]}`;

  if (BLOB_TOKEN) {
    const { put } = await import('@vercel/blob');
    const blob = await put(name, buf, { access: 'public', contentType: type, addRandomSuffix: false, token: BLOB_TOKEN });
    return { url: blob.url };
  }
  if (onVercel) return { error: 'Photo storage is not connected. In Vercel, add Blob storage to this project.' };

  const fs = await import('node:fs/promises');
  const path = await import('node:path');
  const dest = path.join(process.cwd(), 'public', 'uploads', name);
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.writeFile(dest, buf);
  return { url: `/uploads/${name}` };
}

export async function deleteImage(url) {
  if (!url) return;
  try {
    if (/^https:\/\/[^/]+\.blob\.vercel-storage\.com\//.test(url) && BLOB_TOKEN) {
      const { del } = await import('@vercel/blob');
      await del(url, { token: BLOB_TOKEN });
    } else if (url.startsWith('/uploads/') && !onVercel) {
      const fs = await import('node:fs/promises');
      const path = await import('node:path');
      const rel = path.normalize(url.slice('/uploads/'.length));
      if (rel.startsWith('..')) return;
      await fs.unlink(path.join(process.cwd(), 'public', 'uploads', rel));
    }
  } catch (err) {
    console.error('Could not delete image:', err.message);
  }
}
