'use client';
import { useState } from 'react';
import { resizeImage } from './resize';

// A file input that shrinks the chosen picture before the form is sent.
export default function ImageInput({ name, label, current, max = 1600, help, allowReset = false }) {
  const [preview, setPreview] = useState(current || '');
  const [busy, setBusy] = useState(false);

  async function onChange(e) {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    setBusy(true);
    const small = await resizeImage(file, max);
    const dt = new DataTransfer();
    dt.items.add(small);
    input.files = dt.files;
    setPreview(URL.createObjectURL(small));
    setBusy(false);
  }

  return (
    <div className="mb-3">
      {label && <label className="form-label" htmlFor={name}>{label}</label>}
      {preview && <img src={preview} alt="" className="img-preview" />}
      <input id={name} name={name} type="file" accept="image/jpeg,image/png,image/gif,image/webp" className="form-control" onChange={onChange} />
      {busy && <div className="form-text">Preparing picture…</div>}
      {help && <div className="form-text">{help}</div>}
      {allowReset && current && (
        <div className="form-check mt-1">
          <input className="form-check-input" type="checkbox" id={`${name}__reset`} name={`${name}__reset`} />
          <label className="form-check-label small" htmlFor={`${name}__reset`}>Remove this picture (use the default)</label>
        </div>
      )}
    </div>
  );
}
