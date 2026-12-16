// Short notices shown after an admin action. Only these fixed texts can be
// shown, so a link cannot put its own words on an admin page.
export const FLASH = {
  password: ['success', 'Your password has been changed.'],
  event_added: ['success', 'Event added.'],
  event_saved: ['success', 'Event updated.'],
  event_deleted: ['success', 'Event deleted.'],
  event_invalid: ['danger', 'Please give the event a title, a description and a valid date.'],
  photo_deleted: ['success', 'Photo deleted.'],
  msg_deleted: ['success', 'Message deleted.'],
  enrollment_deleted: ['success', 'Application deleted.'],
  sub_deleted: ['success', 'Subscriber removed.'],
  sub_saved: ['success', 'Subscriber updated.'],
  user_added: ['success', 'User added.'],
  user_saved: ['success', 'User updated.'],
  user_deleted: ['success', 'User deleted.'],
  user_exists: ['danger', 'That email address already has an account.'],
  user_invalid: ['danger', 'Enter a valid email, a role, and a password of at least 8 characters.'],
  user_self: ['danger', 'You cannot suspend, delete or demote your own account.'],
  user_last: ['danger', 'There must always be at least one active main administrator.'],
  settings_saved: ['success', 'Changes saved. They are live on the website now.'],
  upload_failed: ['danger', 'One of the pictures could not be uploaded. Use a JPEG, PNG, GIF or WebP under 4 MB.'],
  storage_missing: ['danger', 'Photo storage is not connected. In Vercel, add Blob storage to this project.'],
};

export function flashFrom(sp) {
  const key = typeof sp?.flash === 'string' ? sp.flash : '';
  return FLASH[key] || null;
}
