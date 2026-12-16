import '@/styles/standalone.css';
import ComingSoon from '@/components/ComingSoon';
import { getSettings, imageUrl } from '@/lib/settings';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Student Portal — Coming Soon' };

export default async function ComingSoonPage() {
  const s = await getSettings();
  return <ComingSoon logo={imageUrl(s.logo_img, '/img/logo.png')} launch={/^\d{4}-\d{2}-\d{2}$/.test(s.portal_launch_date) ? s.portal_launch_date : ''} />;
}
