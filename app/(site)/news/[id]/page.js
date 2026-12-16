import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import { formatDate, getEvent } from '@/lib/data';

async function load(params) {
  const { id } = await params;
  const n = Number(id);
  if (!Number.isInteger(n) || n <= 0) return null;
  return getEvent(n);
}

export async function generateMetadata({ params }) {
  const data = await load(params);
  if (!data) return { title: 'News & Events' };
  return {
    title: data.ev.title,
    description: String(data.ev.description || '').slice(0, 160),
    openGraph: data.ev.image_url ? { images: [data.ev.image_url] } : undefined,
  };
}

export default async function EventPage({ params }) {
  const data = await load(params);
  if (!data) notFound();
  const { ev, prev, next } = data;
  const isPast = ev.is_past;
  return (
    <>
      <PageHeader title={isPast ? 'Event Report' : 'Upcoming Event'} crumbs={[{ label: 'News & Events', href: '/news' }, { label: 'Event Detail' }]} />
      <div className="container pb-5">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <article className="event-article">
              {ev.image_url && <img src={ev.image_url} alt="" className="event-hero" />}
              <div className="event-body">
                <div className="event-meta">
                  <span className="meta-badge date"><i className="bi bi-calendar3" /> {formatDate(ev.event_date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  {isPast ? (
                    <span className="meta-badge past"><i className="bi bi-archive" /> Past Event</span>
                  ) : (
                    <span className="meta-badge upcoming"><i className="bi bi-alarm" /> Upcoming</span>
                  )}
                </div>
                <h2 className="event-title">{ev.title}</h2>
                <div className="event-description">{ev.description}</div>
                <div className="d-flex flex-wrap gap-2 mt-4 pt-3 border-top">
                  <Link href="/news" className="btn btn-outline-secondary btn-sm"><i className="bi bi-arrow-left me-1" />Back to Events</Link>
                  <Link href="/enroll" className="btn btn-primary btn-sm"><i className="bi bi-pencil-square me-1" />Enroll Now</Link>
                  <Link href="/contact" className="btn btn-outline-primary btn-sm"><i className="bi bi-chat-dots me-1" />Contact Us</Link>
                </div>
                {(prev || next) && (
                  <nav className="event-nav" aria-label="More events">
                    {prev ? (
                      <Link href={`/news/${prev.id}`}>
                        <i className="bi bi-chevron-left flex-shrink-0" />
                        <div><div style={{ fontSize: '.75rem', opacity: 0.65 }}>Previous</div><div className="nav-title">{prev.title}</div></div>
                      </Link>
                    ) : <div />}
                    {next && (
                      <Link href={`/news/${next.id}`} style={{ marginLeft: 'auto', textAlign: 'right' }}>
                        <div><div style={{ fontSize: '.75rem', opacity: 0.65 }}>Next</div><div className="nav-title">{next.title}</div></div>
                        <i className="bi bi-chevron-right flex-shrink-0" />
                      </Link>
                    )}
                  </nav>
                )}
              </div>
            </article>
          </div>
        </div>
      </div>
    </>
  );
}
