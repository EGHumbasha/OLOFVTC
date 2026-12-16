import PageHeader from '@/components/PageHeader';
import GalleryGrid from '@/components/GalleryGrid';
import { getGallery } from '@/lib/data';
import { getSettings } from '@/lib/settings';
import { GALLERY_CATEGORIES, coursesWithSettings } from '@/lib/courses';

export const metadata = { title: 'Photo Gallery' };

export default async function GalleryPage({ searchParams }) {
  const { cat } = await searchParams;
  const images = await getGallery();
  const titles = Object.fromEntries(coursesWithSettings(await getSettings()).map((c) => [c.slug, c.title]));
  // Only categories that have photos, newest first (as before).
  const order = [];
  for (const im of images) if (!order.includes(im.category)) order.push(im.category);
  const categories = order
    .map((slug) => GALLERY_CATEGORIES.find((c) => c.slug === slug))
    .filter(Boolean)
    .map((c) => ({ ...c, label: titles[c.slug] || c.label }));
  return (
    <>
      <PageHeader img="/img/cat-2.jpg" title="Photo Gallery" crumbs={[{ label: 'Gallery' }]} />
      <section className="container pb-5">
        <div className="text-center mb-5">
          <p className="section-title bg-white text-center text-primary px-3">Our Work</p>
          <h2>Photo Gallery</h2>
        </div>
        {images.length ? (
          <GalleryGrid images={images} categories={categories} initial={typeof cat === 'string' ? cat : 'all'} />
        ) : (
          <div className="text-center py-5 text-muted">
            <i className="bi bi-images fs-1 d-block mb-3" />
            <p>No gallery images uploaded yet. Images will appear here once uploaded via the admin panel.</p>
          </div>
        )}
      </section>
    </>
  );
}
