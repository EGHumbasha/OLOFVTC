'use server';
import crypto from 'node:crypto';
import { redirect } from 'next/navigation';
import { dbConfigured, one, query } from '@/lib/db';
import {
  checkPassword, clearFailedLogins, clientIp, currentAdmin, endSession, hashPassword,
  lockSecondsLeft, passwordProblem, recordFailedLogin, startSession,
} from '@/lib/auth';
import { getSettings } from '@/lib/settings';
import { emailLayout, esc, mailConfigured, sendEmail } from '@/lib/mail';
import { headers } from 'next/headers';

function lockMessage(sec) {
  const m = Math.ceil(sec / 60);
  return `Too many failed login attempts. Try again in ${m} minute${m === 1 ? '' : 's'}.`;
}

// Used by both /admin/login and /portal. On the portal, a password that is
// not an admin's goes to the "coming soon" page (there are no student
// accounts yet), but it still counts toward the lockout.
export async function login(_prev, fd) {
  const portal = fd.get('mode') === 'portal';
  const email = String(fd.get('email') || '').trim().toLowerCase().slice(0, 200);
  const password = String(fd.get('password') || '');
  if (!email || !password) return { error: 'Please enter your email and password.', email };
  if (!dbConfigured) {
    return {
      error: portal
        ? 'Online login is not open yet. Please contact the school office.'
        : 'The website has no database yet, so nobody can sign in. In Vercel: Storage → connect a Neon Postgres database to this project, then Deployments → Redeploy.',
      email,
    };
  }

  const ip = await clientIp();
  let user;
  try {
    const left = await lockSecondsLeft(ip);
    if (left > 0) return { error: lockMessage(left), email };
    user = await one('SELECT * FROM admin_users WHERE email = $1', [email]);
  } catch (err) {
    console.error('Login database error:', err);
    return { error: portal ? 'Login is not available right now. Please try again later.' : `The website cannot reach its database (${String(err.code || err.message).slice(0, 120)}). Reload this page for details.`, email };
  }
  const ok = await checkPassword(user, password);
  if (ok && user.is_active) {
    await clearFailedLogins(ip);
    await startSession(user);
    redirect(user.must_change_password ? '/admin/change-password' : '/admin');
  }
  await recordFailedLogin(ip);
  if (ok && !user.is_active) return { error: 'Your account has been suspended. Please contact the administrator.', email };
  if (portal) redirect('/coming-soon');
  const nowLeft = await lockSecondsLeft(ip);
  return { error: nowLeft > 0 ? lockMessage(nowLeft) : 'Invalid email or password.', email };
}

export async function logout() {
  await endSession();
  redirect('/admin/login');
}

const hashToken = (t) => crypto.createHash('sha256').update(t).digest('hex');

export async function requestPasswordReset(_prev, fd) {
  const email = String(fd.get('email') || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { error: 'Please enter a valid email.' };
  if (!dbConfigured || !mailConfigured) return { error: 'Password reset by email is not set up. Ask the main administrator to reset your password.' };
  const ip = await clientIp();
  if ((await lockSecondsLeft(ip)) > 0) return { error: 'Too many attempts. Please try again later.' };
  await recordFailedLogin(ip); // counts toward the same limit, so this cannot be used to spam
  const user = await one('SELECT id, email FROM admin_users WHERE email = $1 AND is_active', [email]);
  if (user) {
    const token = crypto.randomBytes(32).toString('base64url');
    await query('DELETE FROM password_resets WHERE user_id = $1 OR expires_at < now()', [user.id]);
    await query(`INSERT INTO password_resets (token_hash, user_id, expires_at) VALUES ($1, $2, now() + interval '1 hour')`, [hashToken(token), user.id]);
    const h = await headers();
    const origin = process.env.SITE_URL || `${h.get('x-forwarded-proto') || 'https'}://${h.get('host')}`;
    const link = `${origin}/admin/reset-password?token=${token}`;
    const s = await getSettings();
    await sendEmail({
      to: user.email,
      subject: `Password Reset — ${s.school_name}`,
      html: emailLayout('Password Reset', `<p>Hello,</p><p>Click the link below to choose a new password for the website admin panel. The link expires in 1 hour.</p><p><a href="${esc(link)}">${esc(link)}</a></p><p>If you did not ask for this, ignore this email.</p>`, s),
    });
  }
  return { ok: true };
}

export async function resetPassword(_prev, fd) {
  const token = String(fd.get('token') || '');
  const pw = String(fd.get('password') || '');
  if (pw !== String(fd.get('confirm') || '')) return { error: 'Passwords do not match.' };
  const problem = passwordProblem(pw);
  if (problem) return { error: problem };
  const row = await one('SELECT user_id FROM password_resets WHERE token_hash = $1 AND expires_at > now()', [hashToken(token)]);
  if (!row) return { error: 'This reset link is invalid or has expired.' };
  await query('UPDATE admin_users SET password_hash = $1, must_change_password = FALSE WHERE id = $2', [await hashPassword(pw), row.user_id]);
  await query('DELETE FROM password_resets WHERE user_id = $1', [row.user_id]);
  return { ok: true };
}

export async function changeOwnPassword(_prev, fd) {
  const user = await currentAdmin();
  if (!user) redirect('/admin/login');
  const current = String(fd.get('current') || '');
  const pw = String(fd.get('password') || '');
  if (!(await checkPassword(user, current))) return { error: 'Your current password is not correct.' };
  if (pw !== String(fd.get('confirm') || '')) return { error: 'New passwords do not match.' };
  const problem = passwordProblem(pw);
  if (problem) return { error: problem };
  if (pw === current) return { error: 'Choose a password different from the current one.' };
  const hash = await hashPassword(pw);
  await query('UPDATE admin_users SET password_hash = $1, must_change_password = FALSE WHERE id = $2', [hash, user.id]);
  await startSession({ ...user, password_hash: hash }); // other sessions are signed out
  redirect('/admin?flash=password');
}
