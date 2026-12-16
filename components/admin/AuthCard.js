import Link from 'next/link';

export default function AuthCard({ title, children, back = true }) {
  return (
    <div className="admin-auth">
      <div className="card bg-white text-center">
        <img src="/img/logo.png" alt="Our Lady of Fatima VTC" style={{ width: 96, margin: '0 auto 14px' }} />
        <h1 className="mb-3">{title}</h1>
        {children}
        {back && <p className="mt-4 mb-0 small"><Link href="/" className="text-muted text-decoration-none"><i className="bi bi-arrow-left me-1" />Back to website</Link></p>}
      </div>
    </div>
  );
}
