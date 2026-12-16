import { requireAdmin } from '@/lib/auth';
import { many } from '@/lib/db';
import { csvResponse, toCsv } from '@/lib/csv';

export const dynamic = 'force-dynamic';

export async function GET() {
  await requireAdmin();
  const rows = await many('SELECT email, is_active, subscribed_at FROM newsletter_subscribers ORDER BY subscribed_at DESC');
  const csv = toCsv(['Email', 'Status', 'Subscribed'], rows.map((r) => [r.email, r.is_active ? 'Active' : 'Paused', r.subscribed_at]));
  return csvResponse(`subscribers-${new Date().toISOString().slice(0, 10)}.csv`, csv);
}
