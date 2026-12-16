import Link from 'next/link';
import Flash from '@/components/admin/Flash';
import { requireAdmin } from '@/lib/auth';
import { many, one } from '@/lib/db';
import { mailConfigured } from '@/lib/mail';
import { storageConfigured } from '@/lib/storage';
import { formatDate } from '@/lib/data';

export const metadata = { title: 'Dashboard' };

function Stat({ href, icon, bg, num, label, sub }) {
  return (
    <div className="col-sm-6 col-xl-3">
      <Link href={href} className="stat-card">
        <div className="icon" style={{ background: bg }}><i className={`bi ${icon}`} /></div>
        <div><div className="num">{num}</div><div className="lbl">{label}{sub ? ` · ${sub}` : ''}</div></div>
      </Link>
    </div>
  );
}

const when = (d) => new Date(d).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Harare' });

export default async function Dashboard({ searchParams }) {
  const user = await requireAdmin();
  const sp = await searchParams;
  const s = await one(`SELECT
    (SELECT COUNT(*)::int FROM events) AS events,
    (SELECT COUNT(*)::int FROM events WHERE event_date >= (now() AT TIME ZONE 'Africa/Harare')::date) AS upcoming,
    (SELECT COUNT(*)::int FROM contact_messages) AS messages,
    (SELECT COUNT(*)::int FROM contact_messages WHERE NOT is_read) AS unread,
    (SELECT COUNT(*)::int FROM enrollments) AS enrollments,
    (SELECT COUNT(*)::int FROM enrollments WHERE NOT is_read) AS new_enrollments,
    (SELECT COUNT(*)::int FROM newsletter_subscribers WHERE is_active) AS subscribers,
    (SELECT COUNT(*)::int FROM gallery_images) AS photos`);
  const msgs = await many('SELECT id, name, subject, is_read, submitted_at FROM contact_messages ORDER BY submitted_at DESC LIMIT 5');
  const apps = await many('SELECT id, first_name, last_name, course, is_read, submitted_at FROM enrollments ORDER BY submitted_at DESC LIMIT 5');
  const events = await many('SELECT id, title, event_date FROM events ORDER BY created_at DESC LIMIT 5');
  const setup = [];
  if (!storageConfigured) setup.push('Photo storage is not connected: in Vercel, open the project, go to Storage, and add Blob. Until then, pictures cannot be uploaded.');
  if (!mailConfigured) setup.push('Email is not set up, so the website cannot send emails (form copies, password resets). Forms are still saved here. Add the SMTP settings in Vercel to turn it on.');
  if (process.env.ADMIN_PASSWORD && user.role === 'superadmin') setup.push('ADMIN_PASSWORD is still set in Vercel. It was only needed to create the first account: you can delete it from the project’s Environment Variables.');

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h1 className="h4 mb-0">Dashboard</h1>
          <small className="text-muted">Welcome back, {user.email}</small>
        </div>
        <div className="d-flex gap-2">
          <Link href="/admin/gallery" className="btn btn-primary btn-sm"><i className="bi bi-upload me-1" />Upload Photos</Link>
          <Link href="/admin/events" className="btn btn-success btn-sm"><i className="bi bi-plus-circle me-1" />Add Event</Link>
        </div>
      </div>
      <Flash sp={sp} />
      {setup.map((t) => <div className="alert alert-warning py-2 small" key={t}><i className="bi bi-exclamation-triangle me-2" />{t}</div>)}
      <div className="row g-3 mb-4">
        <Stat href="/admin/enrollments" icon="bi-person-plus" bg="#ff8c00" num={s.enrollments} label="Applications" sub={`${s.new_enrollments} new`} />
        <Stat href="/admin/messages" icon="bi-envelope" bg="#005f99" num={s.messages} label="Messages" sub={`${s.unread} unread`} />
        <Stat href="/admin/events" icon="bi-calendar-event" bg="#28a745" num={s.events} label="Events" sub={`${s.upcoming} upcoming`} />
        <Stat href="/admin/subscribers" icon="bi-people" bg="#8e24aa" num={s.subscribers} label="Subscribers" sub={`${s.photos} photos`} />
      </div>
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="panel h-100">
            <h2 className="panel-title"><i className="bi bi-person-plus text-warning" />Latest applications</h2>
            {apps.length ? (
              <ul className="list-group list-group-flush">
                {apps.map((a) => (
                  <li className={`list-group-item px-0 d-flex justify-content-between gap-2${a.is_read ? '' : ' fw-bold'}`} key={a.id}>
                    <span>{a.first_name} {a.last_name} <small className="text-muted fw-normal">— {a.course}</small></span>
                    <small className="text-muted text-nowrap fw-normal">{when(a.submitted_at)}</small>
                  </li>
                ))}
              </ul>
            ) : <p className="text-muted mb-0">No applications yet.</p>}
            <Link href="/admin/enrollments" className="small d-inline-block mt-2">All applications →</Link>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="panel h-100">
            <h2 className="panel-title"><i className="bi bi-envelope text-primary" />Latest messages</h2>
            {msgs.length ? (
              <ul className="list-group list-group-flush">
                {msgs.map((m) => (
                  <li className={`list-group-item px-0 d-flex justify-content-between gap-2${m.is_read ? '' : ' fw-bold'}`} key={m.id}>
                    <span>{m.name} <small className="text-muted fw-normal">— {m.subject}</small></span>
                    <small className="text-muted text-nowrap fw-normal">{when(m.submitted_at)}</small>
                  </li>
                ))}
              </ul>
            ) : <p className="text-muted mb-0">No messages yet.</p>}
            <Link href="/admin/messages" className="small d-inline-block mt-2">All messages →</Link>
          </div>
        </div>
        <div className="col-12">
          <div className="panel">
            <h2 className="panel-title"><i className="bi bi-calendar-event text-success" />Recently added events</h2>
            {events.length ? (
              <ul className="list-group list-group-flush">
                {events.map((e) => (
                  <li className="list-group-item px-0 d-flex justify-content-between gap-2" key={e.id}>
                    <Link href={`/admin/events/${e.id}`}>{e.title}</Link>
                    <small className="text-muted text-nowrap">{formatDate(e.event_date)}</small>
                  </li>
                ))}
              </ul>
            ) : <p className="text-muted mb-0">No events yet. <Link href="/admin/events">Add the first one.</Link></p>}
          </div>
        </div>
      </div>
    </>
  );
}
