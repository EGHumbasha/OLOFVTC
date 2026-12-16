import Sidebar from '@/components/admin/Sidebar';
import { requireAdmin } from '@/lib/auth';
import { one } from '@/lib/db';

export default async function PanelLayout({ children }) {
  const user = await requireAdmin();
  const c = await one(`SELECT
      (SELECT COUNT(*)::int FROM contact_messages WHERE NOT is_read) AS messages,
      (SELECT COUNT(*)::int FROM enrollments WHERE NOT is_read) AS enrollments`);
  return (
    <div className="admin-shell">
      <Sidebar superadmin={user.role === 'superadmin'} email={user.email} counts={c} />
      <main className="admin-main">{children}</main>
    </div>
  );
}
