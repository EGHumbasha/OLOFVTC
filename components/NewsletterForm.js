'use client';
import { useState } from 'react';

export async function subscribe(email, hp = '') {
  try {
    const r = await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, hp }),
    });
    return await r.json();
  } catch {
    return { success: false, message: 'Something went wrong. Please try again.' };
  }
}

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [hp, setHp] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return setMsg({ ok: false, text: 'Please enter your email address.' });
    setBusy(true);
    const d = await subscribe(email.trim(), hp);
    setMsg({ ok: d.success, text: d.message });
    if (d.success) setEmail('');
    setBusy(false);
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <input type="text" className="hp-field" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={(e) => setHp(e.target.value)} />
      <div className="newsletter-box">
        <input className="form-control border-0 w-100 py-3 ps-4" type="email" placeholder="Your email address" aria-label="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button type="submit" disabled={busy}>{busy ? '…' : 'Sign Up'}</button>
      </div>
      {msg && <div className={`mt-2 small ${msg.ok ? 'text-success' : 'text-warning'}`} role="status">{msg.text}</div>}
    </form>
  );
}
