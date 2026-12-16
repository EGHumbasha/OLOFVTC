'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { one, query } from '@/lib/db';
import { hashPassword, passwordProblem, requireAdmin } from '@/lib/auth';
import { deleteImage, saveImage, storageConfigured } from '@/lib/storage';
import { DEFAULT_SETTINGS, saveSettings } from '@/lib/settings';
import { COURSES, GALLERY_CATEGORIES } from '@/lib/courses';

const str = (fd, k, max = 5000) => String(fd.get(k) ?? '').trim().slice(0, max);
const id = (fd) => {
  const n = Number(fd.get('id'));
  return Number.isInteger(n) && n > 0 ? n : 0;
};
const hasFile = (f) => f && typeof f !== 'string' && f.size > 0;
const done = (path, flash) => {
  revalidatePath('/', 'layout');
  redirect(`${path}${path.includes('?') ? '&' : '?'}flash=${flash}`);
};

/* ---------- Events (News & Updates) ---------- */

function eventFields(fd) {
  const title = str(fd, 'title', 255);
  const description = str(fd, 'description', 20000);
  const date = str(fd, 'event_date', 10);
  const ok = title && description && /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date));
  return ok ? { title, description, date } : null;
}

export async function addEvent(fd) {
  await requireAdmin();
  const f = eventFields(fd);
  if (!f) done('/admin/events', 'event_invalid');
  let imageUrl = null;
  if (hasFile(fd.get('image'))) {
    const r = await saveImage(fd.get('image'), 'events', 'event');
    if (r.error) done('/admin/events', storageConfigured ? 'upload_failed' : 'storage_missing');
    imageUrl = r.url;
  }
  await query('INSERT INTO events (title, description, event_date, image_url) VALUES ($1,$2,$3,$4)', [f.title, f.description, f.date, imageUrl]);
  done('/admin/events', 'event_added');
}

export async function updateEvent(fd) {
  await requireAdmin();
  const eid = id(fd);
  const ev = await one('SELECT * FROM events WHERE id = $1', [eid]);
  if (!ev) redirect('/admin/events');
  const f = eventFields(fd);
  if (!f) done(`/admin/events/${eid}`, 'event_invalid');
  let imageUrl = ev.image_url;
  if (hasFile(fd.get('image'))) {
    const r = await saveImage(fd.get('image'), 'events', 'event');
    if (r.error) done(`/admin/events/${eid}`, storageConfigured ? 'upload_failed' : 'storage_missing');
    imageUrl = r.url;
  } else if (fd.get('remove_image') === 'on') {
    imageUrl = null;
  }
  await query('UPDATE events SET title=$1, description=$2, event_date=$3, image_url=$4 WHERE id=$5', [f.title, f.description, f.date, imageUrl, eid]);
  if (imageUrl !== ev.image_url) await deleteImage(ev.image_url);
  done('/admin/events', 'event_saved');
}

export async function deleteEvent(fd) {
  await requireAdmin();
  const ev = await one('DELETE FROM events WHERE id = $1 RETURNING image_url', [id(fd)]);
  if (ev) await deleteImage(ev.image_url);
  done('/admin/events', 'event_deleted');
}

/* ---------- Gallery ---------- */

// Called once per photo by the uploader, so each request stays small.
export async function uploadGalleryImage(fd) {
  const user = await requireAdmin();
  const category = str(fd, 'category', 60);
  if (!GALLERY_CATEGORIES.some((c) => c.slug === category)) return { error: 'Choose a category first.' };
  const r = await saveImage(fd.get('file'), 'gallery', category);
  if (r.error) return { error: r.error };
  await query('INSERT INTO gallery_images (url, category, uploaded_by) VALUES ($1,$2,$3)', [r.url, category, user.id]);
  revalidatePath('/', 'layout');
  return { ok: true };
}

export async function deleteGalleryImage(fd) {
  await requireAdmin();
  const row = await one('DELETE FROM gallery_images WHERE id = $1 RETURNING url', [id(fd)]);
  if (row) await deleteImage(row.url);
  done('/admin/gallery', 'photo_deleted');
}

/* ---------- Messages, applications, subscribers ---------- */

export async function setMessageRead(fd) {
  await requireAdmin();
  await query('UPDATE contact_messages SET is_read = $1 WHERE id = $2', [fd.get('read') === '1', id(fd)]);
  revalidatePath('/admin', 'layout');
}

export async function deleteMessage(fd) {
  await requireAdmin();
  await query('DELETE FROM contact_messages WHERE id = $1', [id(fd)]);
  done('/admin/messages', 'msg_deleted');
}

export async function setEnrollmentRead(fd) {
  await requireAdmin();
  await query('UPDATE enrollments SET is_read = $1 WHERE id = $2', [fd.get('read') === '1', id(fd)]);
  revalidatePath('/admin', 'layout');
}

export async function deleteEnrollment(fd) {
  await requireAdmin();
  await query('DELETE FROM enrollments WHERE id = $1', [id(fd)]);
  done('/admin/enrollments', 'enrollment_deleted');
}

export async function toggleSubscriber(fd) {
  await requireAdmin();
  await query('UPDATE newsletter_subscribers SET is_active = NOT is_active WHERE id = $1', [id(fd)]);
  done('/admin/subscribers', 'sub_saved');
}

export async function deleteSubscriber(fd) {
  await requireAdmin();
  await query('DELETE FROM newsletter_subscribers WHERE id = $1', [id(fd)]);
  done('/admin/subscribers', 'sub_deleted');
}

/* ---------- Users (main administrators only) ---------- */

const ROLES = ['admin', 'superadmin'];

async function activeSuperadmins(exceptId = 0) {
  const r = await one(`SELECT COUNT(*)::int AS n FROM admin_users WHERE role = 'superadmin' AND is_active AND id <> $1`, [exceptId]);
  return r.n;
}

export async function addUser(fd) {
  await requireAdmin({ superadmin: true });
  const email = str(fd, 'email', 200).toLowerCase();
  const role = str(fd, 'role', 20);
  const pw = String(fd.get('password') || '');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !ROLES.includes(role) || passwordProblem(pw)) done('/admin/users', 'user_invalid');
  if (await one('SELECT id FROM admin_users WHERE email = $1', [email])) done('/admin/users', 'user_exists');
  await query('INSERT INTO admin_users (email, password_hash, role, must_change_password) VALUES ($1,$2,$3,$4)', [email, await hashPassword(pw), role, fd.get('must_change') === 'on']);
  done('/admin/users', 'user_added');
}

export async function updateUser(fd) {
  const me = await requireAdmin({ superadmin: true });
  const uid = id(fd);
  const target = await one('SELECT * FROM admin_users WHERE id = $1', [uid]);
  if (!target) redirect('/admin/users');
  const op = str(fd, 'op', 20);

  if (op === 'role') {
    const role = str(fd, 'role', 20);
    if (!ROLES.includes(role)) done('/admin/users', 'user_invalid');
    if (uid === me.id && role !== 'superadmin') done('/admin/users', 'user_self');
    if (target.role === 'superadmin' && role !== 'superadmin' && (await activeSuperadmins(uid)) === 0) done('/admin/users', 'user_last');
    await query('UPDATE admin_users SET role = $1 WHERE id = $2', [role, uid]);
  } else if (op === 'toggle') {
    if (uid === me.id) done('/admin/users', 'user_self');
    if (target.is_active && target.role === 'superadmin' && (await activeSuperadmins(uid)) === 0) done('/admin/users', 'user_last');
    await query('UPDATE admin_users SET is_active = NOT is_active WHERE id = $1', [uid]);
  } else if (op === 'password') {
    const pw = String(fd.get('password') || '');
    if (passwordProblem(pw)) done('/admin/users', 'user_invalid');
    // Changing the password also signs that user out everywhere.
    await query('UPDATE admin_users SET password_hash = $1, must_change_password = $2 WHERE id = $3', [await hashPassword(pw), uid !== me.id, uid]);
  }
  done('/admin/users', 'user_saved');
}

export async function deleteUser(fd) {
  const me = await requireAdmin({ superadmin: true });
  const uid = id(fd);
  if (uid === me.id) done('/admin/users', 'user_self');
  const target = await one('SELECT role, is_active FROM admin_users WHERE id = $1', [uid]);
  if (target?.role === 'superadmin' && target.is_active && (await activeSuperadmins(uid)) === 0) done('/admin/users', 'user_last');
  await query('DELETE FROM admin_users WHERE id = $1', [uid]);
  done('/admin/users', 'user_deleted');
}

/* ---------- Site Editor (main administrators only) ---------- */

const COURSE_KEYS = COURSES.flatMap((c) => [`course_${c.slug}_title`, `course_${c.slug}_desc`]);
const COURSE_IMAGES = COURSES.map((c) => `course_${c.slug}_img`);
const TEXT_KEYS = new Set([...Object.keys(DEFAULT_SETTINGS).filter((k) => !k.endsWith('_img')), ...COURSE_KEYS]);
const IMAGE_KEYS = new Set([...Object.keys(DEFAULT_SETTINGS).filter((k) => k.endsWith('_img')), ...COURSE_IMAGES]);
const SECTIONS = ['homepage', 'about', 'courses', 'school', 'branding'];

export async function saveSiteSettings(fd) {
  await requireAdmin({ superadmin: true });
  const section = SECTIONS.includes(str(fd, 'section', 20)) ? str(fd, 'section', 20) : 'homepage';
  const values = {};
  for (const [key, val] of fd.entries()) {
    if (TEXT_KEYS.has(key) && typeof val === 'string') values[key] = val.trim().slice(0, 5000);
  }
  for (const key of IMAGE_KEYS) {
    const f = fd.get(key);
    if (hasFile(f)) {
      const r = await saveImage(f, 'site', key.replace(/_img$/, ''));
      if (r.error) done(`/admin/settings?section=${section}`, storageConfigured ? 'upload_failed' : 'storage_missing');
      values[key] = r.url;
    } else if (fd.get(`${key}__reset`) === 'on') {
      values[key] = '';
    }
  }
  await saveSettings(values);
  done(`/admin/settings?section=${section}`, 'settings_saved');
}
