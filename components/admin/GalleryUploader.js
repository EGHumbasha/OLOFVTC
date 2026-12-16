'use client';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { uploadGalleryImage } from '@/app/actions/admin';
import { resizeImage } from './resize';

// Sends photos one at a time (each shrunk first), so many photos can be added
// at once without going over the upload size limit.
export default function GalleryUploader({ categories }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const [category, setCategory] = useState('');
  const [files, setFiles] = useState([]);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(null);
  const [errors, setErrors] = useState([]);

  async function upload(e) {
    e.preventDefault();
    if (!category || files.length === 0) return;
    setBusy(true);
    setErrors([]);
    const errs = [];
    let ok = 0;
    for (let i = 0; i < files.length; i++) {
      setProgress({ done: i, total: files.length });
      try {
        const fd = new FormData();
        fd.set('category', category);
        fd.set('file', await resizeImage(files[i], 1600));
        const r = await uploadGalleryImage(fd);
        if (r?.error) errs.push(`${files[i].name}: ${r.error}`);
        else ok++;
      } catch {
        errs.push(`${files[i].name}: upload failed.`);
      }
    }
    setProgress({ done: files.length, total: files.length, ok });
    setErrors(errs);
    setFiles([]);
    if (inputRef.current) inputRef.current.value = '';
    setBusy(false);
    router.refresh();
  }

  return (
    <form onSubmit={upload}>
      <div className="row g-3 align-items-end">
        <div className="col-md-4">
          <label className="form-label" htmlFor="category">Category</label>
          <select id="category" className="form-select" value={category} onChange={(e) => setCategory(e.target.value)} required>
            <option value="">Choose…</option>
            {categories.map((c) => <option key={c.slug} value={c.slug}>{c.label}</option>)}
          </select>
        </div>
        <div className="col-md-5">
          <label className="form-label" htmlFor="files">Photos</label>
          <input ref={inputRef} id="files" type="file" multiple accept="image/jpeg,image/png,image/gif,image/webp" className="form-control"
            onChange={(e) => setFiles(Array.from(e.target.files || []))} required />
        </div>
        <div className="col-md-3">
          <button type="submit" className="btn btn-primary w-100" disabled={busy || !category || files.length === 0}>
            {busy ? `Uploading ${progress ? progress.done + 1 : 1} of ${files.length}…` : `Upload${files.length ? ` ${files.length} photo${files.length > 1 ? 's' : ''}` : ''}`}
          </button>
        </div>
      </div>
      {!busy && progress?.ok > 0 && <div className="alert alert-success py-2 mt-3 mb-0">{progress.ok} photo{progress.ok > 1 ? 's' : ''} added to the gallery.</div>}
      {errors.length > 0 && (
        <div className="alert alert-danger py-2 mt-3 mb-0">
          <strong>Some photos were not added:</strong>
          <ul className="mb-0 small">{errors.map((m, i) => <li key={i}>{m}</li>)}</ul>
        </div>
      )}
      <div className="form-text mt-2">JPEG, PNG, GIF or WebP. Photos are shrunk automatically before upload.</div>
    </form>
  );
}
