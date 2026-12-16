'use client';
import { useCallback, useEffect, useState } from 'react';

export default function GalleryGrid({ images, categories, initial }) {
  const [filter, setFilter] = useState(categories.some((c) => c.slug === initial) ? initial : 'all');
  const [open, setOpen] = useState(-1);
  const shown = images.filter((im) => filter === 'all' || im.category === filter);
  const label = (slug) => categories.find((c) => c.slug === slug)?.label || slug;

  const close = useCallback(() => setOpen(-1), []);
  const step = useCallback((d) => setOpen((o) => (o + d + shown.length) % shown.length), [shown.length]);

  useEffect(() => {
    if (open < 0) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, close, step]);

  return (
    <>
      <div className="filter-btns" role="group" aria-label="Filter photos">
        <button type="button" className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All</button>
        {categories.map((c) => (
          <button type="button" key={c.slug} className={`btn ${filter === c.slug ? 'btn-primary' : 'btn-outline-primary'}`} aria-pressed={filter === c.slug} onClick={() => setFilter(c.slug)}>{c.label}</button>
        ))}
      </div>
      <div className="gallery-grid">
        {shown.map((im, k) => (
          <button type="button" className="gallery-item" key={im.id} onClick={() => setOpen(k)} aria-label={`Open photo: ${label(im.category)}`}>
            <img src={im.url} alt={label(im.category)} loading="lazy" />
            <div className="gallery-overlay"><h6 className="mb-0 text-white">{label(im.category)}</h6></div>
          </button>
        ))}
      </div>
      {open >= 0 && shown[open] && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={(e) => e.target === e.currentTarget && close()}>
          <button type="button" className="lb-btn lb-close" onClick={close} aria-label="Close"><i className="bi bi-x-lg" /></button>
          {shown.length > 1 && <button type="button" className="lb-btn lb-prev" onClick={() => step(-1)} aria-label="Previous photo"><i className="bi bi-chevron-left" /></button>}
          <img src={shown[open].url} alt={label(shown[open].category)} />
          <p className="text-white mt-3 mb-0">{label(shown[open].category)} · {open + 1} / {shown.length}</p>
          {shown.length > 1 && <button type="button" className="lb-btn lb-next" onClick={() => step(1)} aria-label="Next photo"><i className="bi bi-chevron-right" /></button>}
        </div>
      )}
    </>
  );
}
