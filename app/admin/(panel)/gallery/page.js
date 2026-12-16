import Link from 'next/link';
import Flash from '@/components/admin/Flash';
import ConfirmButton from '@/components/admin/ConfirmButton';
import GalleryUploader from '@/components/admin/GalleryUploader';
import { deleteGalleryImage } from '@/app/actions/admin';
import { requireAdmin } from '@/lib/auth';
import { many } from '@/lib/db';
import { GALLERY_CATEGORIES } from '@/lib/courses';
import { storageConfigured } from '@/lib/storage';

export const metadata = { title: 'Gallery' };

export default async function GalleryAdmin({ searchParams }) {
  await requireAdmin();
  const sp = await searchParams;
  const cat = GALLERY_CATEGORIES.some((c) => c.slug === sp?.cat) ? sp.cat : '';
  const photos = await many(
    `SELECT g.*, u.email FROM gallery_images g LEFT JOIN admin_users u ON u.id = g.uploaded_by
     ${cat ? 'WHERE g.category = $1' : ''} ORDER BY g.uploaded_at DESC, g.id DESC`,
    cat ? [cat] : []
  );
  const label = Object.fromEntries(GALLERY_CATEGORIES.map((c) => [c.slug, c.label]));
  return (
    <>
      <h1 className="h4 mb-4">Gallery</h1>
      <Flash sp={sp} />
      {!storageConfigured && (
        <div className="alert alert-warning">Photo storage is not connected yet. In Vercel, open this project&rsquo;s <strong>Storage</strong> tab and add <strong>Blob</strong>, then redeploy.</div>
      )}
      <div className="panel">
        <h2 className="panel-title"><i className="bi bi-cloud-upload text-success" />Add photos</h2>
        <GalleryUploader categories={GALLERY_CATEGORIES} />
      </div>
      <div className="panel">
        <h2 className="panel-title"><i className="bi bi-images" />Photos ({photos.length})</h2>
        <div className="d-flex flex-wrap gap-2 mb-3">
          <Link href="/admin/gallery" className={`btn btn-sm ${cat ? 'btn-outline-secondary' : 'btn-primary'}`}>All</Link>
          {GALLERY_CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/admin/gallery?cat=${c.slug}`} className={`btn btn-sm ${cat === c.slug ? 'btn-primary' : 'btn-outline-secondary'}`}>{c.label}</Link>
          ))}
        </div>
        {photos.length === 0 ? <p className="text-muted mb-0">No photos here yet.</p> : (
          <div className="row g-3">
            {photos.map((p) => (
              <div key={p.id} className="col-6 col-md-4 col-xl-3">
                <div className="gallery-admin-item">
                  <img src={p.url} alt="" loading="lazy" />
                  <div className="p-2 d-flex justify-content-between align-items-center">
                    <small className="text-muted text-truncate" title={p.email || ''}>{label[p.category] || p.category}</small>
                    <form action={deleteGalleryImage}>
                      <input type="hidden" name="id" value={p.id} />
                      <ConfirmButton message="Delete this photo?" title="Delete"><i className="bi bi-trash" /></ConfirmButton>
                    </form>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
