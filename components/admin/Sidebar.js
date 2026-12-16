'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { logout } from '@/app/actions/auth';

export default function Sidebar({ superadmin, email, counts }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const items = [
    ['/admin', 'bi-speedometer2', 'Dashboard'],
    ['/admin/events', 'bi-calendar-event', 'News & Events'],
    ['/admin/gallery', 'bi-images', 'Gallery'],
    ['/admin/enrollments', 'bi-person-plus', 'Applications', counts.enrollments],
    ['/admin/messages', 'bi-envelope', 'Messages', counts.messages],
    ['/admin/subscribers', 'bi-people', 'Subscribers'],
  ];
  const superItems = [
    ['/admin/settings', 'bi-lightning-charge-fill', 'Site Editor'],
    ['/admin/users', 'bi-person-gear', 'Admin Users'],
  ];
  const active = (href) => (href === '/admin' ? pathname === '/admin' : pathname.startsWith(href));
  const link = ([href, icon, label, badge]) => (
    <Link key={href} href={href} className={active(href) ? 'active' : ''} aria-current={active(href) ? 'page' : undefined}>
      <i className={`bi ${icon}`} />{label}
      {badge > 0 && <span className="badge rounded-pill bg-warning text-dark">{badge}</span>}
    </Link>
  );

  return (
    <>
      <button type="button" className="admin-toggle" onClick={() => setOpen(true)} aria-label="Open menu"><i className="bi bi-list" /></button>
      <div className={`admin-backdrop${open ? ' open' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`admin-sidebar${open ? ' open' : ''}`}>
        <div className="brand">
          <img src="/img/logo.png" alt="" />
          <div>
            <div style={{ fontWeight: 700, fontSize: '.95rem' }}>Fatima VTC</div>
            <div style={{ fontSize: '.75rem', opacity: 0.6 }}>Admin Panel</div>
          </div>
        </div>
        <nav aria-label="Admin">
          {items.map(link)}
          {superadmin && <div className="side-section">Main administrator</div>}
          {superadmin && superItems.map(link)}
        </nav>
        <div className="bottom">
          <div className="px-3 pt-3 pb-1 small" style={{ color: 'rgba(255,255,255,.55)', wordBreak: 'break-all' }}>{email}</div>
          <nav aria-label="Account">
            <Link href="/admin/change-password"><i className="bi bi-key" />Change password</Link>
            <a href="/" target="_blank" rel="noopener"><i className="bi bi-box-arrow-up-right" />View website</a>
          </nav>
          <form action={logout}>
            <button type="submit" className="side-btn logout"><i className="bi bi-box-arrow-right" />Sign out</button>
          </form>
        </div>
      </aside>
    </>
  );
}
