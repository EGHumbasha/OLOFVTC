'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

// Fades sections in as they scroll into view (what WOW.js did before), and
// shows the back-to-top button after scrolling down.
export default function SiteEffects() {
  const pathname = usePathname();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.wow:not(.animated)'));
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          const el = en.target;
          const delay = el.dataset.wowDelay;
          if (delay) el.style.animationDelay = delay;
          el.classList.remove('wow-pending');
          el.classList.add('animated');
          io.unobserve(el);
        }
      },
      { rootMargin: '0px 0px -40px 0px' }
    );
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) continue; // already on screen: leave as is
      el.classList.add('wow-pending');
      io.observe(el);
    }
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`btn btn-lg btn-primary back-to-top${showTop ? ' show' : ''}`}
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <i className="bi bi-arrow-up" />
    </button>
  );
}
