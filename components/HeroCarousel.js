'use client';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

export default function HeroCarousel({ slides }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  const go = useCallback((k) => setI((k + n) % n), [n]);

  useEffect(() => {
    if (paused || n < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(i + 1), 6000);
    return () => clearTimeout(t);
  }, [i, paused, n, go]);

  return (
    <section className="hero mb-5" aria-roledescription="carousel" aria-label="Highlights" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {slides.map((sl, k) => (
        <div key={k} className={`hero-slide${k === i ? ' active' : ''}`} aria-hidden={k !== i} role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}`}>
          <img src={sl.img} alt="" fetchPriority={k === 0 ? 'high' : undefined} loading={k === 0 ? 'eager' : 'lazy'} />
          <div className="hero-overlay">
            <div className="container">
              <div className="row justify-content-start">
                <div className="col-sm-10 col-lg-8">
                  {sl.tag && <h5 className="eyebrow text-uppercase mb-3 animated slideInDown">{sl.tag}</h5>}
                  <h1 className="mb-3 animated slideInDown">{sl.title}</h1>
                  {sl.text && <p className="fs-5 text-white mb-4 pb-2">{sl.text}</p>}
                  {sl.btn1 && <Link href={sl.btn1.href} tabIndex={k === i ? 0 : -1} className="btn btn-outline-light py-md-3 px-md-5 me-3 mb-2 animated slideInLeft">{sl.btn1.text}</Link>}
                  {sl.btn2 && <Link href={sl.btn2.href} tabIndex={k === i ? 0 : -1} className="btn btn-light py-md-3 px-md-5 mb-2 animated slideInRight">{sl.btn2.text}</Link>}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
      {n > 1 && (
        <>
          <button type="button" className="hero-nav prev" onClick={() => go(i - 1)} aria-label="Previous slide"><i className="bi bi-chevron-left" /></button>
          <button type="button" className="hero-nav next" onClick={() => go(i + 1)} aria-label="Next slide"><i className="bi bi-chevron-right" /></button>
          <div className="hero-dots">
            {slides.map((_, k) => (
              <button type="button" key={k} className={k === i ? 'active' : ''} onClick={() => go(k)} aria-label={`Show slide ${k + 1}`} aria-current={k === i} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
