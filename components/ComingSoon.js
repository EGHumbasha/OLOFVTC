'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { subscribe } from './NewsletterForm';

function parts(ms) {
  const pad = (n) => String(n).padStart(2, '0');
  return [
    [pad(Math.floor(ms / 86400000)), 'Days'],
    [pad(Math.floor((ms % 86400000) / 3600000)), 'Hours'],
    [pad(Math.floor((ms % 3600000) / 60000)), 'Minutes'],
    [pad(Math.floor((ms % 60000) / 1000)), 'Seconds'],
  ];
}

export default function ComingSoon({ logo, launch }) {
  const [now, setNow] = useState(null);
  const [stars, setStars] = useState([]);
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const target = launch ? new Date(`${launch}T00:00:00+02:00`).getTime() : NaN;

  useEffect(() => {
    setStars(Array.from({ length: 120 }, () => {
      const size = Math.random() * 3 + 1;
      return { width: size, height: size, top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`, animationDuration: `${Math.random() * 4 + 2}s`, animationDelay: `${Math.random() * 5}s` };
    }));
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const showCountdown = now !== null && Number.isFinite(target) && target > now;

  async function notify(e) {
    e.preventDefault();
    if (!email.trim()) return setMsg({ ok: false, text: 'Please enter your email address.' });
    setBusy(true);
    const d = await subscribe(email.trim());
    setMsg({ ok: d.success, text: d.success ? "✓ You're on the list! We'll notify you when the portal launches." : d.message });
    if (d.success) setEmail('');
    setBusy(false);
  }

  return (
    <div className="standalone soon-page">
      <div className="bg" />
      <div className="stars" aria-hidden="true">{stars.map((s, i) => <div className="star" style={s} key={i} />)}</div>
      <div className="content-wrap">
        <div className="logo-wrap"><img src={logo} alt="Our Lady of Fatima VTC" /></div>
        <h1>Student Portal<br /><span>Coming Soon</span></h1>
        <p className="tagline">We&rsquo;re building a dedicated online space for our students.<br />Track your progress, access resources, and stay connected.</p>
        {showCountdown && (
          <div className="countdown-wrap" aria-label="Time until launch">
            {parts(target - now).map(([n, l]) => (
              <div className="countdown-block" key={l}><div className="num">{n}</div><div className="lbl">{l}</div></div>
            ))}
          </div>
        )}
        <div className="features">
          {[['fa-graduation-cap', 'Course Materials'], ['fa-calendar-check', 'Attendance Tracker'], ['fa-file-alt', 'Results & Transcripts'], ['fa-bell', 'Announcements'], ['fa-comments', 'Messaging']].map(([i, t]) => (
            <div className="feature-chip" key={t}><i className={`fas ${i}`} /> {t}</div>
          ))}
        </div>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '.95rem', marginBottom: 12 }}>Get notified when the portal launches:</p>
        <form className="notify-form" onSubmit={notify} noValidate>
          <input type="email" placeholder="Your email address" aria-label="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button type="submit" disabled={busy}><i className={`fas ${busy ? 'fa-spinner fa-spin' : 'fa-paper-plane'} me-1`} />{busy ? 'Sending…' : 'Notify Me'}</button>
        </form>
        <div className="notify-msg" role="status" style={{ color: msg ? (msg.ok ? '#7fe3ff' : '#ffb3b3') : undefined }}>{msg?.text}</div>
        <Link href="/" className="back-link"><i className="fas fa-arrow-left" /> Back to Home</Link>
      </div>
    </div>
  );
}
