import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import '@fontsource/heebo/400.css';
import '@fontsource/heebo/500.css';
import '@fontsource/heebo/600.css';
import '@fontsource/nunito/600.css';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import 'animate.css/animate.min.css';
import '@/styles/template.css';
import '@/styles/site.css';
import '@/styles/refresh.css';
import BootstrapClient from '@/components/BootstrapClient';

const siteUrl = process.env.SITE_URL || 'https://ourladyoffatimavtc.co.zw';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Our Lady of Fatima Vocational Training Centre',
    template: '%s — Our Lady of Fatima VTC',
  },
  description:
    'Practical vocational training in Bulawayo: hairdressing, bakery, catering, cutting & designing, interior decor, beauty therapy, computers, welding, woodwork and events decor.',
  icons: { icon: '/img/logo.png', apple: '/img/logo.png' },
  openGraph: {
    type: 'website',
    siteName: 'Our Lady of Fatima Vocational Training Centre',
    images: ['/img/carousel-1.jpg'],
  },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#005f99' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <BootstrapClient />
      </body>
    </html>
  );
}
