'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function CourseGrid({ courses }) {
  const [filter, setFilter] = useState('all');

  // Menu links like /courses#welding select that course and scroll to it.
  useEffect(() => {
    function fromHash() {
      const id = window.location.hash.slice(1);
      const c = courses.find((x) => x.anchor === id);
      if (!c) return;
      setFilter(c.slug);
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [courses]);

  const shown = courses.filter((c) => filter === 'all' || c.slug === filter);

  return (
    <>
      <div className="filter-wrap" role="group" aria-label="Filter courses">
        <button type="button" className={`f-btn${filter === 'all' ? ' active' : ''}`} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All Courses</button>
        {courses.map((c) => (
          <button type="button" key={c.slug} className={`f-btn${filter === c.slug ? ' active' : ''}`} aria-pressed={filter === c.slug} onClick={() => setFilter(c.slug)}>{c.title}</button>
        ))}
      </div>
      <div className="row g-4">
        {shown.map((c) => (
          <div className="col-lg-4 col-md-6" key={c.slug}>
            <article className="course-card" id={c.anchor}>
              <div className="img-wrap">
                <div className="color-bar" style={{ background: c.color }} />
                <div className="img-clip">
                  {c.img ? <img src={c.img} alt={c.title} loading="lazy" /> : <div className="no-photo-fill" style={{ background: c.color }}><i className={`fas ${c.icon}`} aria-hidden="true" /></div>}
                  <div className="img-overlay">
                    <Link href={`/gallery?cat=${c.slug}`} className="overlay-btn"><i className="bi bi-images me-2" />View Gallery</Link>
                  </div>
                </div>
                <div className="icon-badge" style={{ background: c.color }}><i className={`fas ${c.icon}`} /></div>
              </div>
              <div className="card-body-inner">
                <h3 className="course-title">{c.title}</h3>
                <p className="course-desc">{c.desc}</p>
                <div className="course-meta">
                  <span className="meta-badge"><i className="bi bi-clock" /> {c.duration}</span>
                  <span className="meta-badge"><i className="bi bi-bar-chart" /> {c.level}</span>
                  <span className="meta-badge"><i className="bi bi-patch-check" /> Certificate</span>
                </div>
                <ul className="outcomes">
                  {c.outcomes.map((o) => <li key={o}>{o}</li>)}
                </ul>
                <div className="btn-row">
                  <Link href={`/enroll?course=${encodeURIComponent(c.title)}`} className="btn-enroll-card"><i className="bi bi-pencil-square me-1" />Enroll Now</Link>
                  <Link href="/contact" className="btn-gallery-card"><i className="bi bi-chat-dots me-1" />Enquire</Link>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </>
  );
}
