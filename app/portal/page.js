import { redirect } from 'next/navigation';
import '@/styles/standalone.css';
import PortalForm from '@/components/PortalForm';
import { currentAdmin } from '@/lib/auth';
import { dbConfigured } from '@/lib/db';
import { getSettings, imageUrl } from '@/lib/settings';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Student Portal' };

export default async function PortalPage() {
  if (dbConfigured && (await currentAdmin())) redirect('/admin');
  const s = await getSettings();
  return <PortalForm logo={imageUrl(s.logo_img, '/img/logo.png')} />;
}
