import Link from 'next/link';
import Flash from '@/components/admin/Flash';
import ImageInput from '@/components/admin/ImageInput';
import SubmitButton from '@/components/admin/SubmitButton';
import { saveSiteSettings } from '@/app/actions/admin';
import { requireAdmin } from '@/lib/auth';
import { COURSES } from '@/lib/courses';
import { DEFAULT_SETTINGS, getSettings, imageUrl } from '@/lib/settings';
import { storageConfigured } from '@/lib/storage';

export const metadata = { title: 'Site Editor' };

const TABS = [
  ['homepage', 'Homepage', 'bi-house'],
  ['about', 'About page', 'bi-info-circle'],
  ['courses', 'Courses', 'bi-mortarboard'],
  ['school', 'School details', 'bi-building'],
  ['branding', 'Logo', 'bi-palette'],
];

// [key, label, kind]; kind: text (default), area, url, date, image
const FIELDS = {
  homepage: [
    ['Slide 1', [
      ['slide1_tag', 'Small heading'], ['slide1_title', 'Title'], ['slide1_text', 'Text', 'area'],
      ['slide1_btn1_text', 'Button 1 text'], ['slide1_btn1_link', 'Button 1 link'],
      ['slide1_btn2_text', 'Button 2 text'], ['slide1_btn2_link', 'Button 2 link'],
      ['slide1_img', 'Background picture', 'image'],
    ]],
    ['Slide 2', [
      ['slide2_tag', 'Small heading'], ['slide2_title', 'Title'], ['slide2_text', 'Text', 'area'],
      ['slide2_btn1_text', 'Button 1 text'], ['slide2_btn1_link', 'Button 1 link'],
      ['slide2_btn2_text', 'Button 2 text'], ['slide2_btn2_link', 'Button 2 link'],
      ['slide2_img', 'Background picture', 'image'],
    ]],
    ['Four feature boxes', [1, 2, 3, 4].flatMap((n) => [
      [`service${n}_title`, `Box ${n} title`], [`service${n}_icon`, `Box ${n} icon (Font Awesome name, e.g. fa-tools)`], [`service${n}_text`, `Box ${n} text`, 'area'],
    ])],
    ['Welcome section', [
      ['home_about_title', 'Title'], ['home_about_text1', 'Paragraph 1', 'area'], ['home_about_text2', 'Paragraph 2', 'area'],
    ]],
  ],
  about: [
    ['Introduction', [
      ['about_subtitle', 'Small heading'], ['about_title', 'Title'],
      ['about_text1', 'Paragraph 1', 'area'], ['about_text2', 'Paragraph 2', 'area'], ['about_img', 'Picture', 'image'],
    ]],
    ['Mission, vision and values', [
      ['mission_text', 'Mission', 'area'], ['vision_text', 'Vision', 'area'], ['values_text', 'Values', 'area'],
    ]],
    ['Leadership', [
      ['principal_name', 'Principal name'], ['principal_title', 'Principal title'], ['principal_message', 'Principal message', 'area'], ['principal_img', 'Principal photo', 'image'],
      ['deputy_name', 'Deputy principal name (leave empty to hide)'], ['deputy_img', 'Deputy photo', 'image'],
      ['administrator_name', 'Administrator name (leave empty to hide)'], ['administrator_img', 'Administrator photo', 'image'],
    ]],
  ],
  school: [
    ['Contact details', [
      ['school_name', 'School name'], ['school_phone', 'Phone'], ['school_email', 'General email (receives contact messages)'],
      ['school_reg_email', 'Registration email (receives applications)'], ['school_address', 'Address', 'area'], ['office_hours', 'Office hours', 'area'],
    ]],
    ['Social media (leave empty to hide)', [
      ['school_facebook', 'Facebook page link', 'url'], ['school_twitter', 'X (Twitter) link', 'url'], ['school_youtube', 'YouTube link', 'url'],
    ]],
    ['Student portal', [
      ['portal_launch_date', 'Portal launch date (shows a countdown on the “coming soon” page; leave empty to hide it)', 'date'],
    ]],
  ],
  branding: [
    ['Logo', [['logo_img', 'Logo (shown in the menu bar and footer)', 'image']]],
  ],
};

function Field({ k, label, kind, s }) {
  const v = s[k] ?? '';
  if (kind === 'image') {
    const isDefault = !v || v === DEFAULT_SETTINGS[k];
    return <ImageInput name={k} label={label} current={imageUrl(v, imageUrl(DEFAULT_SETTINGS[k]))} allowReset={!isDefault} max={k === 'logo_img' ? 600 : 1920} />;
  }
  return (
    <div className="mb-3">
      <label className="form-label" htmlFor={k}>{label}</label>
      {kind === 'area'
        ? <textarea id={k} name={k} className="form-control" rows={3} defaultValue={v} />
        : <input id={k} name={k} type={kind || 'text'} className="form-control" defaultValue={v} />}
    </div>
  );
}

export default async function SettingsPage({ searchParams }) {
  await requireAdmin({ superadmin: true });
  const sp = await searchParams;
  const section = TABS.some(([t]) => t === sp?.section) ? sp.section : 'homepage';
  const s = await getSettings();
  return (
    <>
      <h1 className="h4 mb-2">Site Editor</h1>
      <p className="text-muted small mb-4">Change the words and pictures on the website. Changes go live as soon as you save.</p>
      <Flash sp={sp} />
      {!storageConfigured && <div className="alert alert-warning py-2">Picture uploads need Blob storage. In Vercel, open this project&rsquo;s <strong>Storage</strong> tab and add <strong>Blob</strong>. Text changes work without it.</div>}
      <ul className="nav nav-tabs mb-0">
        {TABS.map(([t, label, icon]) => (
          <li key={t} className="nav-item">
            <Link href={`/admin/settings?section=${t}`} className={`nav-link${t === section ? ' active' : ''}`}><i className={`bi ${icon} me-1`} />{label}</Link>
          </li>
        ))}
      </ul>
      <form action={saveSiteSettings} className="panel" style={{ borderTopLeftRadius: 0, borderTopRightRadius: 0 }} key={section}>
        <input type="hidden" name="section" value={section} />
        {section === 'courses' ? (
          <>
            <p className="small text-muted">Leave a box empty to use the standard text.</p>
            {COURSES.map((c) => {
              const img = (s[`course_${c.slug}_img`] || '').trim();
              return (
                <fieldset key={c.slug} className="border rounded p-3 mb-3">
                  <legend className="float-none w-auto px-2 fs-6 fw-semibold mb-0">{c.title}</legend>
                  <div className="row">
                    <div className="col-md-7">
                      <div className="mb-3"><label className="form-label" htmlFor={`course_${c.slug}_title`}>Name</label>
                        <input id={`course_${c.slug}_title`} name={`course_${c.slug}_title`} className="form-control" placeholder={c.title} defaultValue={s[`course_${c.slug}_title`] || ''} /></div>
                      <div className="mb-3"><label className="form-label" htmlFor={`course_${c.slug}_desc`}>Description</label>
                        <textarea id={`course_${c.slug}_desc`} name={`course_${c.slug}_desc`} rows={3} className="form-control" placeholder={c.desc} defaultValue={s[`course_${c.slug}_desc`] || ''} /></div>
                    </div>
                    <div className="col-md-5">
                      <ImageInput name={`course_${c.slug}_img`} label="Picture" current={imageUrl(img, c.img)} allowReset={Boolean(img)} max={1200} />
                    </div>
                  </div>
                </fieldset>
              );
            })}
          </>
        ) : FIELDS[section].map(([title, fields]) => (
          <fieldset key={title} className="mb-4">
            <legend className="fs-6 fw-semibold border-bottom pb-2 mb-3">{title}</legend>
            {fields.map(([k, label, kind]) => <Field key={k} k={k} label={label} kind={kind} s={s} />)}
          </fieldset>
        ))}
        <div className="position-sticky bottom-0 bg-white py-3 border-top">
          <SubmitButton>Save changes</SubmitButton>
        </div>
      </form>
    </>
  );
}
