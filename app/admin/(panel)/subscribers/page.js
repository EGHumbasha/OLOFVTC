import Flash from '@/components/admin/Flash';
import ConfirmButton from '@/components/admin/ConfirmButton';
import { deleteSubscriber, toggleSubscriber } from '@/app/actions/admin';
import { requireAdmin } from '@/lib/auth';
import { many } from '@/lib/db';
import { formatDate } from '@/lib/data';

export const metadata = { title: 'Subscribers' };

export default async function Subscribers({ searchParams }) {
  await requireAdmin();
  const sp = await searchParams;
  const rows = await many('SELECT * FROM newsletter_subscribers ORDER BY subscribed_at DESC');
  const active = rows.filter((r) => r.is_active).length;
  return (
    <>
      <h1 className="h4 mb-4">Newsletter subscribers</h1>
      <Flash sp={sp} />
      <div className="panel">
        <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
          <span className="text-muted">{active} active of {rows.length}</span>
          <a href="/admin/export/subscribers" className="btn btn-sm btn-outline-success ms-auto"><i className="bi bi-download me-1" />Download CSV</a>
        </div>
        {rows.length === 0 ? <p className="text-muted mb-0">No subscribers yet.</p> : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead><tr><th>Email</th><th>Since</th><th>Status</th><th className="text-end">Actions</th></tr></thead>
              <tbody>
                {rows.map((s) => (
                  <tr key={s.id}>
                    <td><a href={`mailto:${s.email}`}>{s.email}</a></td>
                    <td className="text-nowrap">{formatDate(s.subscribed_at)}</td>
                    <td>{s.is_active ? <span className="badge bg-success">Active</span> : <span className="badge bg-secondary">Paused</span>}</td>
                    <td className="text-end text-nowrap">
                      <form action={toggleSubscriber} className="d-inline">
                        <input type="hidden" name="id" value={s.id} />
                        <button className="btn btn-sm btn-outline-secondary me-1" title={s.is_active ? 'Pause' : 'Reactivate'}><i className={`bi ${s.is_active ? 'bi-pause' : 'bi-play'}`} /></button>
                      </form>
                      <form action={deleteSubscriber} className="d-inline">
                        <input type="hidden" name="id" value={s.id} />
                        <ConfirmButton message={`Remove ${s.email}?`} title="Remove"><i className="bi bi-trash" /></ConfirmButton>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
