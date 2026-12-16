'use client';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

// Homepage hero: words on the left, the photo in an arch on the right (the
// arch comes from the school logo). Slides change every 7 seconds.
export default function HeroCarousel({ slides }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  const go = useCallback((k) => setI((k + n) % n), [n]);

  useEffect(() => {
    if (paused || n < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(i + 1), 7000);
    return () => clearTimeout(t);
  }, [i, paused, n, go]);

  const sl = slides[i] || {};
  return (
    <section className="hero2" aria-roledescription="carousel" aria-label="Highlights"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 order-2 order-lg-1">
            <div className="hero2-text" key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`}>
              {sl.tag && <p className="kicker">{sl.tag}</p>}
              <h1>{sl.title}</h1>
              {sl.text && <p className="lede">{sl.text}</p>}
              <div className="d-flex flex-wrap gap-2">
                {sl.btn2 && <Link href={sl.btn2.href} className="btn btn-accent btn-lg">{sl.btn2.text}</Link>}
                {sl.btn1 && <Link href={sl.btn1.href} className="btn btn-outline-primary btn-lg">{sl.btn1.text}</Link>}
              </div>
            </div>
            {n > 1 && (
              <div className="hero2-controls">
                <button type="button" onClick={() => go(i - 1)} aria-label="Previous slide"><i className="bi bi-arrow-left" /></button>
                <div className="dots">
                  {slides.map((_, k) => (
                    <button type="button" key={k} className={k === i ? 'active' : ''} onClick={() => go(k)} aria-label={`Show slide ${k + 1}`} aria-current={k === i} />
                  ))}
                </div>
                <button type="button" onClick={() => go(i + 1)} aria-label="Next slide"><i className="bi bi-arrow-right" /></button>
              </div>
            )}
          </div>
          <div className="col-lg-6 order-1 order-lg-2">
            <div className="arch-frame hero2-arch">
              <div className="arch">
                {slides.map((s, k) => (
                  <img key={k} src={s.img} alt="" className={k === i ? 'active' : ''} aria-hidden={k !== i}
                    fetchPriority={k === 0 ? 'high' : undefined} loading={k === 0 ? 'eager' : 'lazy'} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
