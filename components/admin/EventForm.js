import ImageInput from './ImageInput';
import SubmitButton from './SubmitButton';

export default function EventForm({ action, ev }) {
  const date = ev?.event_date ? String(ev.event_date instanceof Date ? ev.event_date.toISOString() : ev.event_date).slice(0, 10) : '';
  return (
    <form action={action}>
      {ev && <input type="hidden" name="id" value={ev.id} />}
      <div className="row g-3">
        <div className="col-md-8"><label className="form-label" htmlFor="title">Title</label><input id="title" name="title" className="form-control" required maxLength={255} defaultValue={ev?.title} /></div>
        <div className="col-md-4"><label className="form-label" htmlFor="event_date">Date</label><input id="event_date" name="event_date" type="date" className="form-control" required defaultValue={date} /></div>
        <div className="col-12">
          <label className="form-label" htmlFor="description">Description or report</label>
          <textarea id="description" name="description" className="form-control" rows={8} required defaultValue={ev?.description} />
          <div className="form-text">Line breaks are kept. Events dated today or later show as &ldquo;Upcoming&rdquo;; older ones move to &ldquo;Past Events&rdquo;.</div>
        </div>
        <div className="col-md-8">
          <ImageInput name="image" label="Picture (optional)" current={ev?.image_url} max={1400} help="JPEG, PNG, GIF or WebP. Large photos are shrunk automatically." />
          {ev?.image_url && (
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="remove_image" name="remove_image" />
              <label className="form-check-label small" htmlFor="remove_image">Remove the current picture</label>
            </div>
          )}
        </div>
        <div className="col-12"><SubmitButton>{ev ? 'Save changes' : 'Add event'}</SubmitButton></div>
      </div>
    </form>
  );
}
