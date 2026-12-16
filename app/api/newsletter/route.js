import { NextResponse } from 'next/server';
import { dbConfigured, one, query } from '@/lib/db';
import { getSettings } from '@/lib/settings';
import { emailLayout, esc, sendEmail } from '@/lib/mail';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const reply = (success, message, status = 200) => NextResponse.json({ success, message }, { status });

export async function POST(req) {
  let body = {};
  try {
    body = await req.json();
  } catch {
    return reply(false, 'Invalid request.', 400);
  }
  if (body.hp) return reply(true, 'Thank you for subscribing!'); // spam bot
  const email = String(body.email || '').trim().toLowerCase().slice(0, 200);
  if (!email) return reply(false, 'Please enter your email address.');
  if (!EMAIL_RE.test(email)) return reply(false, 'Please enter a valid email address.');
  if (!dbConfigured) return reply(false, 'Sign-up is not available right now. Please try again later.');
  try {
    const existing = await one('SELECT id, is_active FROM newsletter_subscribers WHERE email = $1', [email]);
    if (existing?.is_active) return reply(true, 'You are already subscribed. Thank you!');
    if (existing) await query('UPDATE newsletter_subscribers SET is_active = TRUE, subscribed_at = now() WHERE id = $1', [existing.id]);
    else await query('INSERT INTO newsletter_subscribers (email) VALUES ($1) ON CONFLICT (email) DO NOTHING', [email]);
    const s = await getSettings();
    await sendEmail({
      to: email,
      subject: `You're subscribed — ${s.school_name}`,
      html: emailLayout("You're subscribed!", `<p>Thank you for subscribing to updates from <strong>${esc(s.school_name)}</strong>.</p><p>We'll keep you informed about new courses, events, and news.</p>`, s),
    });
    return reply(true, 'Thank you for subscribing!');
  } catch (err) {
    console.error('Newsletter error:', err.message);
    return reply(false, 'Something went wrong. Please try again.', 500);
  }
}
