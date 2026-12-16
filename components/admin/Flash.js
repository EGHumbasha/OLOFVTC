import { flashFrom } from '@/lib/flash';

export default function Flash({ sp }) {
  const f = flashFrom(sp);
  if (!f) return null;
  return <div className={`alert alert-${f[0]} py-2`} role={f[0] === 'danger' ? 'alert' : 'status'}>{f[1]}</div>;
}
