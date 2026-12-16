'use server';
import { dbConfigured, query } from '@/lib/db';
import { getSettings } from '@/lib/settings';
import { coursesWithSettings } from '@/lib/courses';
import { emailLayout, emailTable, esc, sendEmail } from '@/lib/mail';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const field = (fd, k, max = 2000) => String(fd.get(k) ?? '').trim().slice(0, max);

export async function sendContact(_prev, fd) {
  const fields = {
    name: field(fd, 'name', 120),
    email: field(fd, 'email', 200),
    phone: field(fd, 'phone', 30),
    subject: field(fd, 'subject', 220),
    message: field(fd, 'message', 5000),
  };
  if (field(fd, 'website')) return { ok: true, fields: {} }; // spam bot filled the hidden field
  const errors = [];
  if (!fields.name) errors.push('Your name is required.');
  if (!fields.email) errors.push('Your email is required.');
  else if (!EMAIL_RE.test(fields.email)) errors.push('Please enter a valid email address.');
  if (!fields.subject) errors.push('Subject is required.');
  if (fields.message.length < 10) errors.push('Please enter a message (at least 10 characters).');
  if (errors.length) return { ok: false, errors, fields };
  if (!dbConfigured) return { ok: false, errors: ['The contact form is not available right now. Please email or call us.'], fields };

  try {
    await query('INSERT INTO contact_messages (name, email, phone, subject, message) VALUES ($1,$2,$3,$4,$5)', [fields.name, fields.email, fields.phone || null, fields.subject, fields.message]);
  } catch (err) {
    console.error('Contact save failed:', err.message);
    return { ok: false, errors: ['Sorry, your message could not be sent. Please try again or call us.'], fields };
  }

  const s = await getSettings();
  await sendEmail({
    to: s.school_email,
    replyTo: fields.email,
    subject: `Website Contact: ${fields.subject}`,
    html: emailLayout('New Contact Message', emailTable([['From', fields.name], ['Email', fields.email], ['Phone', fields.phone || '—'], ['Subject', fields.subject], ['Message', fields.message]]), s),
  });
  await sendEmail({
    to: fields.email,
    subject: `We received your message — ${s.school_name}`,
    html: emailLayout('Message Received', `<p>Dear ${esc(fields.name)},</p><p>Thank you for contacting <strong>${esc(s.school_name)}</strong>. We will respond within 1–2 business days.</p><p><strong>Your message:</strong><br>${esc(fields.message).replace(/\n/g, '<br>')}</p>`, s),
  });
  return { ok: true, fields: {} };
}

export async function sendEnrollment(_prev, fd) {
  const s = await getSettings();
  const courses = coursesWithSettings(s).map((c) => c.title);
  const fields = {
    firstName: field(fd, 'firstName', 80),
    lastName: field(fd, 'lastName', 80),
    email: field(fd, 'email', 200),
    phone: field(fd, 'phone', 30),
    dob: field(fd, 'dob', 10),
    gender: field(fd, 'gender', 40),
    course: field(fd, 'course', 120),
    address: field(fd, 'address', 1000),
  };
  if (field(fd, 'website')) return { ok: true, fields: {} };
  const errors = [];
  if (!fields.firstName) errors.push('First name is required.');
  if (!fields.lastName) errors.push('Last name is required.');
  if (!EMAIL_RE.test(fields.email)) errors.push('A valid email address is required.');
  if (!/^[+\d\s\-()]{7,20}$/.test(fields.phone)) errors.push('A valid phone number is required.');
  if (fields.dob && !/^\d{4}-\d{2}-\d{2}$/.test(fields.dob)) errors.push('Please enter a valid date of birth.');
  if (!['', 'Male', 'Female', 'Other'].includes(fields.gender)) errors.push('Please choose a gender from the list.');
  if (!courses.includes(fields.course)) errors.push('Please select a valid course.');
  if (!fields.address) errors.push('Address is required.');
  if (errors.length) return { ok: false, errors, fields };
  if (!dbConfigured) return { ok: false, errors: [`Online applications are not available right now. Please call us on ${s.school_phone}.`], fields };

  try {
    await query(
      'INSERT INTO enrollments (first_name, last_name, email, phone, dob, gender, course, address) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)',
      [fields.firstName, fields.lastName, fields.email, fields.phone, fields.dob || null, fields.gender || null, fields.course, fields.address]
    );
  } catch (err) {
    console.error('Enrollment save failed:', err.message);
    return { ok: false, errors: [`Could not submit your application. Please call us on ${s.school_phone}.`], fields };
  }

  const full = `${fields.firstName} ${fields.lastName}`;
  await sendEmail({
    to: s.school_reg_email || s.school_email,
    replyTo: fields.email,
    subject: `New Enrollment — ${full} (${fields.course})`,
    html: emailLayout('New Enrollment Application', emailTable([['Full Name', full], ['Email', fields.email], ['Phone', fields.phone], ['Date of Birth', fields.dob || '—'], ['Gender', fields.gender || '—'], ['Course Applied', fields.course], ['Address', fields.address]]), s),
  });
  await sendEmail({
    to: fields.email,
    subject: `Enrollment Application Received — ${s.school_name}`,
    html: emailLayout(`Thank You, ${full}!`, `<p>We have received your enrollment application for <strong>${esc(fields.course)}</strong> at <strong>${esc(s.school_name)}</strong>.</p><p>Our admissions team will review your application and contact you within <strong>2–3 business days</strong>.</p>${emailTable([['Name', full], ['Course', fields.course], ['Phone', fields.phone]])}`, s),
  });
  return { ok: true, fields: {} };
}
