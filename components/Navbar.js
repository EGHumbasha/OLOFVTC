'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { dropdown: true },
  { href: '/news', label: 'News & Updates' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact Us' },
  { href: '/portal', label: 'Student Portal' },
];

export default function Navbar({ logo, courses }) {
  const pathname = usePathname();
  const [shrink, setShrink] = useState(false);
  const collapseRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setShrink(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the phone menu after following a link.
  useEffect(() => {
    const el = collapseRef.current;
    if (el && el.classList.contains('show') && window.bootstrap) {
      window.bootstrap.Collapse.getOrCreateInstance(el).hide();
    }
  }, [pathname]);

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <nav id="mainNavbar" className={`navbar navbar-expand-lg glass-nav sticky-top py-3${shrink ? ' shrink' : ''}`}>
      <div className="container-fluid px-4 px-lg-5 d-flex align-items-center">
        <Link href="/" className="navbar-brand d-flex align-items-center me-3">
          <img src={logo} alt="Our Lady of Fatima Vocational Training Centre" id="logo" />
        </Link>
        <button className="navbar-toggler ms-auto" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation">
          <i className="fas fa-bars" style={{ fontSize: 24, color: '#222' }} />
        </button>
        <div className="collapse navbar-collapse" id="navbarCollapse" ref={collapseRef}>
          <ul className="navbar-nav nav-center fw-bold mx-auto align-items-lg-center">
            {LINKS.map((l) =>
              l.dropdown ? (
                <li className="nav-item dropdown" key="courses">
                  <a href="/courses" className={`nav-link dropdown-toggle${isActive('/courses') ? ' active' : ''}`} role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    What We Offer <i className="fa fa-angle-down ms-1" style={{ fontSize: '.8em' }} />
                  </a>
                  <ul className="dropdown-menu border-0 shadow-sm">
                    <li><Link href="/courses" className="dropdown-item fw-bold">All Courses</Link></li>
                    <li><hr className="dropdown-divider" /></li>
                    {courses.map((c) => (
                      <li key={c.slug}><Link href={`/courses#${c.anchor}`} className="dropdown-item">{c.title}</Link></li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li className="nav-item" key={l.href}>
                  <Link href={l.href} className={`nav-link${isActive(l.href) ? ' active' : ''}`} aria-current={isActive(l.href) ? 'page' : undefined}>
                    {l.label}
                  </Link>
                </li>
              )
            )}
          </ul>
          <div className="d-flex align-items-center ms-lg-3">
            <Link href="/enroll" className="btn btn-enroll">Enroll Now</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
