# Our Lady of Fatima Vocational Training Centre — website

The school website at **ourladyoffatimavtc.co.zw**, with an admin panel for
news, the photo gallery, messages, enrollment applications, newsletter
subscribers and the text and pictures on every page.

Built with [Next.js](https://nextjs.org) so that it runs on **Vercel**. The
old PHP site could not run there (Vercel downloaded the `.php` pages instead
of showing them). Old addresses such as `/events.php` and `/about.html`
redirect to the new pages.

## Setting it up on Vercel

1. **Database.** In the Vercel project, open **Storage → Create / Connect →
   Neon (Postgres)** and connect it to this project. This adds
   `DATABASE_URL`. The tables are created automatically on the first visit.
2. **Photo storage.** In **Storage**, add **Blob** and connect it. This adds
   `BLOB_READ_WRITE_TOKEN`. Without it, photo uploads are switched off.
3. **First admin.** In **Settings → Environment Variables**, add
   `ADMIN_EMAIL` (your email) and `ADMIN_PASSWORD` (a temporary password,
   8+ characters).
4. **Email (optional but recommended).** Add `SMTP_HOST`, `SMTP_PORT`,
   `SMTP_USER`, `SMTP_PASS` (for Gmail, an *app password*), `SMTP_FROM`.
   These send contact messages and applications to the school's inbox and
   allow "forgot password" emails.
5. **Redeploy** (Deployments → ⋯ → Redeploy) so the new settings are used.
6. Go to **/admin**, sign in with the temporary password, and choose a new
   one. Then delete `ADMIN_PASSWORD` from Vercel.

## Admin panel (`/admin`)

| Section | Who | What |
| --- | --- | --- |
| Dashboard | everyone | counts, latest applications, messages, events |
| News & Events | everyone | add, edit, delete; dated today or later = upcoming |
| Gallery | everyone | upload many photos at once, by course |
| Applications / Messages | everyone | read, mark read, delete, download CSV |
| Subscribers | everyone | pause, remove, download CSV |
| Site Editor | main admins | homepage slides, about page, courses, contact details, logo, portal launch date |
| Users | main admins | add staff, change roles, reset passwords, suspend |

Photos are shrunk in the browser before upload, so phone photos are fine.

## Working on it locally

```bash
npm install
cp .env.example .env.local   # fill in DATABASE_URL at least
npm run dev                  # http://localhost:3000
```

Without `BLOB_READ_WRITE_TOKEN`, local uploads are saved to `public/uploads`.

## Layout

- `app/(site)/` — public pages
- `app/admin/` — admin panel; `app/actions/` — form handlers
- `components/` — page parts; `lib/` — database, sign-in, email, storage
- `styles/` — site, admin and template CSS; `public/img/` — pictures
