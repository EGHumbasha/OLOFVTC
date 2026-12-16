'use client';
import { useState } from 'react';

export default function NewsTabs({ upcoming, past }) {
  const [tab, setTab] = useState('upcoming');
  return (
    <>
      <div className="text-center mb-4" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'upcoming'} className={`btn ${tab === 'upcoming' ? 'btn-primary' : 'btn-outline-secondary'} me-2 mb-2`} onClick={() => setTab('upcoming')}>
          Upcoming &amp; Current
        </button>
        <button type="button" role="tab" aria-selected={tab === 'past'} className={`btn ${tab === 'past' ? 'btn-primary' : 'btn-outline-secondary'} mb-2`} onClick={() => setTab('past')}>
          Past Events
        </button>
      </div>
      <div role="tabpanel">{tab === 'upcoming' ? upcoming : past}</div>
    </>
  );
}
