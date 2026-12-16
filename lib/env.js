// Finds the database address and photo-storage key whatever name Vercel gave
// them. Vercel's Storage tab can add a custom prefix (e.g. STORAGE_URL or
// NEON_DATABASE_URL instead of DATABASE_URL), so look at the usual names
// first, then at any variable that holds a Postgres address.

const env = process.env;
const isPg = (v) => typeof v === 'string' && /^postgres(ql)?:\/\//i.test(v.trim());

function findDatabaseUrl() {
  for (const k of ['DATABASE_URL', 'POSTGRES_URL', 'NEON_DATABASE_URL', 'STORAGE_URL', 'DATABASE_URL_UNPOOLED', 'POSTGRES_URL_NON_POOLING']) {
    if (isPg(env[k])) return env[k].trim();
  }
  const keys = Object.keys(env).filter((k) => isPg(env[k])).sort();
  // Prefer pooled addresses; Prisma-only and unpooled ones last.
  const rank = (k) => (/PRISMA/.test(k) ? 3 : /UNPOOLED|NON_POOLING/.test(k) ? 2 : /_URL$/.test(k) ? 0 : 1);
  keys.sort((a, b) => rank(a) - rank(b));
  if (keys.length) return env[keys[0]].trim();
  // Separate PGHOST / PGUSER / PGPASSWORD / PGDATABASE variables.
  if (env.PGHOST && env.PGUSER && env.PGDATABASE) {
    const auth = encodeURIComponent(env.PGUSER) + (env.PGPASSWORD ? ':' + encodeURIComponent(env.PGPASSWORD) : '');
    return `postgresql://${auth}@${env.PGHOST}${env.PGPORT ? ':' + env.PGPORT : ''}/${env.PGDATABASE}?sslmode=require`;
  }
  return '';
}

function findBlobToken() {
  if (env.BLOB_READ_WRITE_TOKEN) return env.BLOB_READ_WRITE_TOKEN.trim();
  const k = Object.keys(env).find((key) => /READ_WRITE_TOKEN$/.test(key) && /^vercel_blob_rw_/.test(env[key] || ''));
  return k ? env[k].trim() : '';
}

export const DATABASE_URL = findDatabaseUrl();
export const BLOB_TOKEN = findBlobToken();
