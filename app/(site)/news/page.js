import PageHeader from '@/components/PageHeader';
import EventCard from '@/components/EventCard';
import NewsTabs from '@/components/NewsTabs';
import { getEvents } from '@/lib/data';

export const metadata = { title: 'News & Updates', description: 'Upcoming and past events at Our Lady of Fatima Vocational Training Centre.' };

function List({ items, past, empty }) {
  if (!items.length) return <div className={`alert ${past ? 'alert-secondary' : 'alert-info'} text-center`}>{empty}</div>;
  return (
    <div className="row">
      {items.map((ev) => (
        <div className="col-md-6 col-lg-4" key={ev.id}><EventCard ev={ev} past={past} /></div>
      ))}
    </div>
  );
}

export default async function NewsPage() {
  const { upcoming, past } = await getEvents();
  return (
    <>
      <PageHeader img="/img/event-1.jpg" title="News & Events" crumbs={[{ label: 'News & Events' }]} />
      <section className="container pb-5">
        <div className="text-center mb-5">
          <p className="section-title bg-white text-center text-primary px-3">Stay Updated</p>
          <h2>News &amp; Events</h2>
          <p className="text-muted">Browse upcoming and past events at Our Lady of Fatima VTC</p>
        </div>
        <NewsTabs
          upcoming={<List items={upcoming} empty="No upcoming events at the moment. Check back soon!" />}
          past={<List items={past} past empty="No past events available." />}
        />
      </section>
    </>
  );
}
