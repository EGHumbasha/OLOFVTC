import Link from 'next/link';
import { notFound } from 'next/navigation';
import EventForm from '@/components/admin/EventForm';
import Flash from '@/components/admin/Flash';
import { updateEvent } from '@/app/actions/admin';
import { requireAdmin } from '@/lib/auth';
import { one } from '@/lib/db';

export const metadata = { title: 'Edit event' };

export default async function EditEvent({ params, searchParams }) {
  await requireAdmin();
  const { id } = await params;
  const n = Number(id);
  const ev = Number.isInteger(n) && n > 0 ? await one('SELECT * FROM events WHERE id = $1', [n]) : null;
  if (!ev) notFound();
  return (
    <>
      <Link href="/admin/events" className="small"><i className="bi bi-arrow-left me-1" />All events</Link>
      <h1 className="h4 my-3">Edit event</h1>
      <Flash sp={await searchParams} />
      <div className="panel"><EventForm action={updateEvent} ev={ev} /></div>
    </>
  );
}
