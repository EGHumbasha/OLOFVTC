/** @type {import('next').NextConfig} */

// Old PHP/HTML addresses keep working: Google results, Facebook posts and
// bookmarks that point at them are sent to the new pages.
const moved = [
  ['/index.html', '/'],
  ['/index.php', '/'],
  ['/about.html', '/about'],
  ['/team.html', '/team'],
  ['/courses.html', '/courses'],
  ['/courses.php', '/courses'],
  ['/events.php', '/news'],
  ['/news.php', '/news'],
  ['/news.html', '/news'],
  ['/events.html', '/news'],
  ['/gallery.php', '/gallery'],
  ['/gallery.html', '/gallery'],
  ['/contact.php', '/contact'],
  ['/contact.html', '/contact'],
  ['/enroll.php', '/enroll'],
  ['/enroll.html', '/enroll'],
  ['/faq.html', '/faq'],
  ['/privacy.html', '/privacy'],
  ['/terms.html', '/terms'],
  ['/portal.php', '/portal'],
  ['/coming-soon.php', '/coming-soon'],
  ['/admissions.html', '/enroll'],
];

const nextConfig = {
  poweredByHeader: false,
  images: { unoptimized: true },
  async redirects() {
    return [
      ...moved.map(([source, destination]) => ({ source, destination, permanent: true })),
      {
        source: '/event.php',
        has: [{ type: 'query', key: 'id', value: '(?<id>\\d+)' }],
        destination: '/news/:id',
        permanent: true,
      },
      { source: '/event.php', destination: '/news', permanent: true },
      { source: '/admin/:page*.php', destination: '/admin', permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'geolocation=(), microphone=(), camera=()' },
        ],
      },
      {
        source: '/admin/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Cache-Control', value: 'no-store' },
        ],
      },
    ];
  },
  experimental: {
    serverActions: { bodySizeLimit: '4mb' },
  },
};

export default nextConfig;
