import Flash from '@/components/admin/Flash';
import ConfirmButton from '@/components/admin/ConfirmButton';
import InboxFilter from '@/components/admin/InboxFilter';
import { deleteEnrollment, setEnrollmentRead } from '@/app/actions/admin';
import { requireAdmin } from '@/lib/auth';
import { many, one } from '@/lib/db';
import { formatDate } from '@/lib/data';

export const metadata = { title: 'Applications' };

const when = (d) => new Date(d).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Harare' });

export default async function Enrollments({ searchParams }) {
  await requireAdmin();
  const sp = await searchParams;
  const show = sp?.show === 'unread';
  const c = await one('SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE NOT is_read)::int AS unread FROM enrollments');
  const rows = await many(`SELECT * FROM enrollments ${show ? 'WHERE NOT is_read' : ''} ORDER BY submitted_at DESC LIMIT 300`);
  return (
    <>
      <h1 className="h4 mb-4">Enrollment applications</h1>
      <Flash sp={sp} />
      <div className="panel">
        <InboxFilter base="/admin/enrollments" show={show} total={c.total} unread={c.unread} exportHref="/admin/export/enrollments" />
        {rows.length === 0 ? <p className="text-muted mb-0">No applications.</p> : rows.map((a) => (
          <div key={a.id} className={`inbox-item${a.is_read ? '' : ' unread'}`}>
            <div className="d-flex flex-wrap justify-content-between gap-2">
              <div>
                <strong>{a.first_name} {a.last_name}</strong> <span className="badge bg-primary-subtle text-primary-emphasis ms-1">{a.course}</span>
                <div className="small text-muted">
                  <a href={`mailto:${a.email}`}>{a.email}</a> · <a href={`tel:${a.phone.replace(/[^+\d]/g, '')}`}>{a.phone}</a>
                </div>
              </div>
              <div className="text-nowrap">
                <small className="text-muted me-2">{when(a.submitted_at)}</small>
                <form action={setEnrollmentRead} className="d-inline">
                  <input type="hidden" name="id" value={a.id} />
                  <input type="hidden" name="read" value={a.is_read ? '0' : '1'} />
                  <button className="btn btn-sm btn-outline-secondary me-1" title={a.is_read ? 'Mark as unread' : 'Mark as read'}>
                    <i className={`bi ${a.is_read ? 'bi-envelope' : 'bi-envelope-open'}`} />
                  </button>
                </form>
                <form action={deleteEnrollment} className="d-inline">
                  <input type="hidden" name="id" value={a.id} />
                  <ConfirmButton message={`Delete the application from ${a.first_name} ${a.last_name}?`} title="Delete"><i className="bi bi-trash" /></ConfirmButton>
                </form>
              </div>
            </div>
            <dl className="row small mb-0 mt-2">
              <dt className="col-sm-3">Date of birth</dt><dd className="col-sm-9">{a.dob ? formatDate(a.dob) : '—'}</dd>
              <dt className="col-sm-3">Gender</dt><dd className="col-sm-9">{a.gender || '—'}</dd>
              <dt className="col-sm-3">Address</dt><dd className="col-sm-9" style={{ whiteSpace: 'pre-wrap' }}>{a.address}</dd>
            </dl>
          </div>
        ))}
      </div>
    </>
  );
}
