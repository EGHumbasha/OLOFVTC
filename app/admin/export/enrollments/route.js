import { requireAdmin } from '@/lib/auth';
import { many } from '@/lib/db';
import { csvResponse, toCsv } from '@/lib/csv';

export const dynamic = 'force-dynamic';

export async function GET() {
  await requireAdmin();
  const rows = await many('SELECT * FROM enrollments ORDER BY submitted_at DESC');
  const csv = toCsv(
    ['First name', 'Last name', 'Email', 'Phone', 'Date of birth', 'Gender', 'Course', 'Address', 'Submitted'],
    rows.map((a) => [a.first_name, a.last_name, a.email, a.phone, a.dob, a.gender, a.course, a.address, a.submitted_at])
  );
  return csvResponse(`applications-${new Date().toISOString().slice(0, 10)}.csv`, csv);
}
