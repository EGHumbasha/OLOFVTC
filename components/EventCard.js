import Link from 'next/link';
import { excerpt, formatDate } from '@/lib/data';

export default function EventCard({ ev, past = false }) {
  return (
    <div className={`event-card${past ? ' past' : ''}`}>
      <img src={ev.image_url || '/img/placeholder.jpg'} alt="" loading="lazy" />
      <div className="body">
        <h3 className="event-title">{ev.title}</h3>
        <p className="event-date">
          <i className={`bi ${past ? 'bi-calendar-check' : 'bi-calendar'} me-2`} />
          {formatDate(ev.event_date)}
        </p>
        <p className="flex-grow-1" style={{ whiteSpace: 'pre-line' }}>{excerpt(ev.description)}</p>
        <Link href={`/news/${ev.id}`} className={`btn ${past ? 'btn-outline-primary' : 'btn-primary'} btn-sm mt-2 align-self-start`}>
          <i className="bi bi-arrow-right-circle me-1" />Read Full Report
        </Link>
      </div>
    </div>
  );
}
