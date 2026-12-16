import Link from 'next/link';
import EventForm from '@/components/admin/EventForm';
import Flash from '@/components/admin/Flash';
import ConfirmButton from '@/components/admin/ConfirmButton';
import { addEvent, deleteEvent } from '@/app/actions/admin';
import { requireAdmin } from '@/lib/auth';
import { many } from '@/lib/db';
import { formatDate } from '@/lib/data';

export const metadata = { title: 'News & Events' };

export default async function EventsAdmin({ searchParams }) {
  await requireAdmin();
  const sp = await searchParams;
  const events = await many(`SELECT *, (event_date >= (now() AT TIME ZONE 'Africa/Harare')::date) AS upcoming FROM events ORDER BY event_date DESC, id DESC`);
  return (
    <>
      <h1 className="h4 mb-4">News &amp; Events</h1>
      <Flash sp={sp} />
      <div className="panel">
        <h2 className="panel-title"><i className="bi bi-plus-circle text-success" />Add an event or news report</h2>
        <EventForm action={addEvent} />
      </div>
      <div className="panel">
        <h2 className="panel-title"><i className="bi bi-list-ul" />All events ({events.length})</h2>
        {events.length === 0 ? <p className="text-muted mb-0">No events yet.</p> : (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead><tr><th>Picture</th><th>Title</th><th>Date</th><th>Status</th><th className="text-end">Actions</th></tr></thead>
              <tbody>
                {events.map((e) => (
                  <tr key={e.id}>
                    <td>{e.image_url ? <img src={e.image_url} alt="" className="thumb" /> : <span className="text-muted small">—</span>}</td>
                    <td>{e.title}</td>
                    <td className="text-nowrap">{formatDate(e.event_date)}</td>
                    <td>{e.upcoming ? <span className="badge bg-success">Upcoming</span> : <span className="badge bg-secondary">Past</span>}</td>
                    <td className="text-end text-nowrap">
                      <a href={`/news/${e.id}`} target="_blank" rel="noopener" className="btn btn-sm btn-outline-secondary me-1" title="View on website"><i className="bi bi-eye" /></a>
                      <Link href={`/admin/events/${e.id}`} className="btn btn-sm btn-outline-primary me-1" title="Edit"><i className="bi bi-pencil" /></Link>
                      <form action={deleteEvent} className="d-inline">
                        <input type="hidden" name="id" value={e.id} />
                        <ConfirmButton message={`Delete "${e.title}"?`} title="Delete"><i className="bi bi-trash" /></ConfirmButton>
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
