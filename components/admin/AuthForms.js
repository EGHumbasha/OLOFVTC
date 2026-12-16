'use client';
import Link from 'next/link';
import { useActionState } from 'react';
import { changeOwnPassword, login, requestPasswordReset, resetPassword } from '@/app/actions/auth';

function Err({ msg }) {
  return msg ? <div className="alert alert-danger text-start py-2" role="alert">{msg}</div> : null;
}

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action} className="text-start">
      <Err msg={state.error} />
      <div className="mb-3"><label className="form-label" htmlFor="email">Email</label><input id="email" name="email" type="email" className="form-control" required autoComplete="username" defaultValue={state.email} autoFocus /></div>
      <div className="mb-3"><label className="form-label" htmlFor="password">Password</label><input id="password" name="password" type="password" className="form-control" required autoComplete="current-password" /></div>
      <button className="btn btn-primary w-100 py-2" disabled={pending}>{pending ? 'Signing in…' : 'Sign in'}</button>
      <p className="text-center mt-3 mb-0 small"><Link href="/admin/forgot-password">Forgot your password?</Link></p>
    </form>
  );
}

export function ForgotForm() {
  const [state, action, pending] = useActionState(requestPasswordReset, {});
  if (state.ok) return <div className="alert alert-success" role="status">If that email belongs to an admin account, a reset link is on its way. It works for 1 hour.</div>;
  return (
    <form action={action} className="text-start">
      <p className="text-muted small">Enter your admin email and we&rsquo;ll send you a link to choose a new password.</p>
      <Err msg={state.error} />
      <div className="mb-3"><label className="form-label" htmlFor="email">Email</label><input id="email" name="email" type="email" className="form-control" required autoComplete="email" /></div>
      <button className="btn btn-primary w-100 py-2" disabled={pending}>{pending ? 'Sending…' : 'Send reset link'}</button>
      <p className="text-center mt-3 mb-0 small"><Link href="/admin/login">Back to sign in</Link></p>
    </form>
  );
}

export function ResetForm({ token }) {
  const [state, action, pending] = useActionState(resetPassword, {});
  if (state.ok) return <div className="alert alert-success" role="status">Password updated. <Link href="/admin/login">Sign in</Link></div>;
  return (
    <form action={action} className="text-start">
      <Err msg={state.error} />
      <input type="hidden" name="token" value={token} />
      <div className="mb-3"><label className="form-label" htmlFor="password">New password <small className="text-muted">(at least 8 characters)</small></label><input id="password" name="password" type="password" className="form-control" required minLength={8} autoComplete="new-password" /></div>
      <div className="mb-3"><label className="form-label" htmlFor="confirm">Confirm password</label><input id="confirm" name="confirm" type="password" className="form-control" required autoComplete="new-password" /></div>
      <button className="btn btn-primary w-100 py-2" disabled={pending}>{pending ? 'Saving…' : 'Save password'}</button>
    </form>
  );
}

export function ChangeForm({ forced }) {
  const [state, action, pending] = useActionState(changeOwnPassword, {});
  return (
    <form action={action} className="text-start">
      {forced && <div className="alert alert-warning py-2 small">Please choose a new password before continuing.</div>}
      <Err msg={state.error} />
      <div className="mb-3"><label className="form-label" htmlFor="current">Current password</label><input id="current" name="current" type="password" className="form-control" required autoComplete="current-password" /></div>
      <div className="mb-3"><label className="form-label" htmlFor="password">New password <small className="text-muted">(at least 8 characters)</small></label><input id="password" name="password" type="password" className="form-control" required minLength={8} autoComplete="new-password" /></div>
      <div className="mb-3"><label className="form-label" htmlFor="confirm">Confirm new password</label><input id="confirm" name="confirm" type="password" className="form-control" required autoComplete="new-password" /></div>
      <button className="btn btn-primary w-100 py-2" disabled={pending}>{pending ? 'Saving…' : 'Change password'}</button>
    </form>
  );
}
