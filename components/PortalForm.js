'use client';
import Link from 'next/link';
import { useActionState, useEffect, useState } from 'react';
import { login } from '@/app/actions/auth';

export default function PortalForm({ logo }) {
  const [state, action, pending] = useActionState(login, {});
  const [show, setShow] = useState(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    setParticles(Array.from({ length: 18 }, () => {
      const size = Math.random() * 60 + 20;
      return { width: size, height: size, left: `${Math.random() * 100}%`, animationDuration: `${Math.random() * 18 + 10}s`, animationDelay: `${Math.random() * 12}s` };
    }));
  }, []);

  return (
    <div className="standalone portal-page">
      <div className="bg" />
      <div className="watermark" />
      <div className="particles" aria-hidden="true">{particles.map((p, i) => <div className="particle" style={p} key={i} />)}</div>
      <div className="portal-card">
        <div className="portal-logo"><img src={logo} alt="Our Lady of Fatima VTC" /></div>
        <h1>Student Portal</h1>
        <p className="subtitle">Our Lady of Fatima Vocational Training Centre</p>
        {state.error && <div className="alert-portal" role="alert"><i className="fas fa-exclamation-circle me-2" />{state.error}</div>}
        <form action={action} noValidate>
          <input type="hidden" name="mode" value="portal" />
          <div className="input-group-custom">
            <i className="fas fa-envelope icon" />
            <input type="email" name="email" placeholder="Email address" aria-label="Email address" required autoComplete="email" defaultValue={state.email} />
          </div>
          <div className="input-group-custom">
            <i className="fas fa-lock icon" />
            <input type={show ? 'text' : 'password'} name="password" placeholder="Password" aria-label="Password" required autoComplete="current-password" />
            <button type="button" className="toggle-pass" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>
              <i className={`fas ${show ? 'fa-eye-slash' : 'fa-eye'}`} />
            </button>
          </div>
          <button type="submit" className="btn-portal" disabled={pending}><i className="fas fa-sign-in-alt me-2" />{pending ? 'Signing in…' : 'Login'}</button>
        </form>
        <div className="portal-footer">
          <p className="mb-1 mt-3">Forgot your password? <Link href="/contact">Contact Us</Link></p>
          <p className="mb-0">Not yet enrolled? <Link href="/enroll">Apply Now</Link></p>
        </div>
      </div>
      <Link href="/" className="back-link"><i className="fas fa-arrow-left" /> Back to Website</Link>
    </div>
  );
}
