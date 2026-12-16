import Flash from '@/components/admin/Flash';
import ConfirmButton from '@/components/admin/ConfirmButton';
import InboxFilter from '@/components/admin/InboxFilter';
import { deleteMessage, setMessageRead } from '@/app/actions/admin';
import { requireAdmin } from '@/lib/auth';
import { many, one } from '@/lib/db';

export const metadata = { title: 'Messages' };

const when = (d) => new Date(d).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Harare' });

export default async function Messages({ searchParams }) {
  await requireAdmin();
  const sp = await searchParams;
  const show = sp?.show === 'unread';
  const c = await one('SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE NOT is_read)::int AS unread FROM contact_messages');
  const rows = await many(`SELECT * FROM contact_messages ${show ? 'WHERE NOT is_read' : ''} ORDER BY submitted_at DESC LIMIT 300`);
  return (
    <>
      <h1 className="h4 mb-4">Contact messages</h1>
      <Flash sp={sp} />
      <div className="panel">
        <InboxFilter base="/admin/messages" show={show} total={c.total} unread={c.unread} />
        {rows.length === 0 ? <p className="text-muted mb-0">No messages.</p> : rows.map((m) => (
          <div key={m.id} className={`inbox-item${m.is_read ? '' : ' unread'}`}>
            <div className="d-flex flex-wrap justify-content-between gap-2">
              <div>
                <strong>{m.subject}</strong>
                <div className="small text-muted">
                  {m.name} · <a href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`}>{m.email}</a>
                  {m.phone && <> · <a href={`tel:${m.phone.replace(/[^+\d]/g, '')}`}>{m.phone}</a></>}
                </div>
              </div>
              <div className="text-nowrap">
                <small className="text-muted me-2">{when(m.submitted_at)}</small>
                <form action={setMessageRead} className="d-inline">
                  <input type="hidden" name="id" value={m.id} />
                  <input type="hidden" name="read" value={m.is_read ? '0' : '1'} />
                  <button className="btn btn-sm btn-outline-secondary me-1" title={m.is_read ? 'Mark as unread' : 'Mark as read'}>
                    <i className={`bi ${m.is_read ? 'bi-envelope' : 'bi-envelope-open'}`} />
                  </button>
                </form>
                <form action={deleteMessage} className="d-inline">
                  <input type="hidden" name="id" value={m.id} />
                  <ConfirmButton message="Delete this message?" title="Delete"><i className="bi bi-trash" /></ConfirmButton>
                </form>
              </div>
            </div>
            <p className="body">{m.message}</p>
          </div>
        ))}
      </div>
    </>
  );
}
