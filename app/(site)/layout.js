import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SiteEffects from '@/components/SiteEffects';
import { getSettings, imageUrl } from '@/lib/settings';
import { coursesWithSettings } from '@/lib/courses';
import { getGallery } from '@/lib/data';

// Pages read the latest content from the database on every visit.
export const dynamic = 'force-dynamic';

export default async function SiteLayout({ children }) {
  const s = await getSettings();
  const courses = coursesWithSettings(s);
  const gallery = await getGallery();
  const photos = gallery.length ? gallery.map((g) => g.url) : courses.map((c) => c.img).filter(Boolean);
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar logo={imageUrl(s.logo_img, '/img/logo.png')} courses={courses.map(({ slug, anchor, title }) => ({ slug, anchor, title }))} />
      <main id="main">{children}</main>
      <Footer s={s} photos={photos} />
      <SiteEffects />
    </>
  );
}
