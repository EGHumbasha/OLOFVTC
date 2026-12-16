import '@/styles/admin.css';

export const dynamic = 'force-dynamic';
export const metadata = { title: { default: 'Admin', template: '%s — Admin — Our Lady of Fatima VTC' }, robots: { index: false, follow: false } };

export default function AdminRoot({ children }) {
  return children;
}
