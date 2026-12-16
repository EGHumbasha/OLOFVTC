import 'server-only';
import nodemailer from 'nodemailer';

// SMTP settings come from environment variables in Vercel. If they are not
// set, nothing is sent: forms are still saved in the database.
export const mailConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

let transport;
function getTransport() {
  if (!transport) {
    const port = Number(process.env.SMTP_PORT || 465);
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transport;
}

export function esc(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toText(html) {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|tr|h\d)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export async function sendEmail({ to, subject, html, replyTo }) {
  if (!mailConfigured) {
    console.warn(`Email not sent (SMTP not configured): ${subject}`);
    return false;
  }
  try {
    await getTransport().sendMail({
      from: { name: process.env.SMTP_NAME || 'Our Lady of Fatima VTC', address: process.env.SMTP_FROM || process.env.SMTP_USER },
      to,
      subject,
      html,
      text: toText(html),
      replyTo: replyTo || undefined,
    });
    return true;
  } catch (err) {
    console.error('Email failed:', err.message);
    return false;
  }
}

// Shared look for every email: blue header bar, white body.
export function emailLayout(title, bodyHtml, s) {
  return `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;">
<div style="background:#005f99;padding:20px 28px;border-radius:8px 8px 0 0;"><h2 style="color:#fff;margin:0;">${esc(title)}</h2></div>
<div style="padding:20px 28px;border:1px solid #e0e0e0;border-top:none;border-radius:0 0 8px 8px;">${bodyHtml}
<hr style="border:none;border-top:1px solid #eee;margin:20px 0;">
<p style="color:#666;font-size:13px;">${esc(s.school_name)}<br>${esc(s.school_phone)} · ${esc(s.school_email)}<br>${esc(s.school_address)}</p>
</div></div>`;
}

export function emailTable(rows) {
  return `<table style="width:100%;border-collapse:collapse;">${rows
    .map(([k, v], i) => {
      const bg = i % 2 ? 'background:#f8f8f8;' : '';
      return `<tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;width:35%;${bg}">${esc(k)}</td><td style="padding:8px;border:1px solid #ddd;${bg}">${esc(v).replace(/\n/g, '<br>')}</td></tr>`;
    })
    .join('')}</table>`;
}
