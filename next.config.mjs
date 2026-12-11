/** @type {import('next').NextConfig} */
const nextConfig = {
  // No Vercel image optimisation: web copies are pre-sized in public/images.
  images: { unoptimized: true },
  poweredByHeader: false,

  async headers() {
    return [
      { source: '/images/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      // PDFs keep their names when updated, so a week rather than immutable.
      { source: '/downloads/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
    ];
  },

  // Old WordPress routes land on the matching section of the single page.
  async redirects() {
    const r = (source, hash) => ({ source, destination: `/#${hash}`, permanent: true });
    const base = '/en/resort/boutique/bali';
    return [
      { source: '/en', destination: '/', permanent: true },
      r('/en/dive-resorts', 'coasts'),
      r(`${base}/:coast(menjangan|tulamben)`, 'coasts'),
      r(`${base}/:coast(menjangan|tulamben)/about-us`, 'coasts'),
      r(`${base}/:coast(menjangan|tulamben)/accommodation/:path*`, 'stay'),
      r(`${base}/menjangan/banjar-banyuwedang-natural-hot-springs`, 'springs'),
      r(`${base}/menjangan/spa-wellness/:path*`, 'springs'),
      r(`${base}/tulamben/seaside-spa`, 'springs'),
      r(`${base}/:coast(menjangan|tulamben)/cuisine`, 'springs'),
      r(`${base}/:coast(menjangan|tulamben)/dive-snorkeling/:path*`, 'dive'),
      r('/en/diving-in-tulamben', 'dive'),
      r(`${base}/:coast(menjangan|tulamben)/experiences-tours`, 'experiences'),
      r(`${base}/events-wedding`, 'experiences'),
      r(`${base}/:coast(menjangan|tulamben)/events/:path*`, 'experiences'),
      r(`${base}/tulamben/events-wedding/:path*`, 'experiences'),
      r(`${base}/:coast(menjangan|tulamben)/packages-special-offers/:path*`, 'book'),
      r(`${base}/:coast(menjangan|tulamben)/book-now`, 'book'),
      r(`${base}/:coast(menjangan|tulamben)/contact-us`, 'book'),
    ];
  },
};

export default nextConfig;
