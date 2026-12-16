import Link from 'next/link';

export default function InboxFilter({ base, show, total, unread, exportHref }) {
  return (
    <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
      <Link href={base} className={`btn btn-sm ${show ? 'btn-outline-secondary' : 'btn-primary'}`}>All ({total})</Link>
      <Link href={`${base}?show=unread`} className={`btn btn-sm ${show ? 'btn-primary' : 'btn-outline-secondary'}`}>Unread ({unread})</Link>
      {exportHref && <a href={exportHref} className="btn btn-sm btn-outline-success ms-auto"><i className="bi bi-download me-1" />Download CSV</a>}
    </div>
  );
}
