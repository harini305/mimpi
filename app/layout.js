import { Fredoka, Mulish } from 'next/font/google';
import './globals.css';

// Two families only. Fredoka stands in for the hand-lettered "mimpi" logo (rounded strokes);
// Mulish is the original site's own body face (Muli).
const display = Fredoka({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-display', display: 'swap' });
const body = Mulish({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-body', display: 'swap' });

const description =
  'Mimpi Resorts: two family-owned dive and hot spring resorts in Bali. Wall diving and sacred hot springs in Menjangan, the USAT Liberty wreck in Tulamben. Book direct for our lowest rates.';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3291'),
  title: 'Mimpi Resorts Bali | Dive and Hot Spring Resorts in Bali',
  description,
  openGraph: {
    title: 'Mimpi Resorts Bali | Dive and Hot Spring Resorts in Bali',
    description,
    siteName: 'Mimpi Resorts',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/images/hero-menjangan-spring-1440.webp', width: 1440, height: 960 }],
  },
};

export const viewport = { themeColor: '#0B3B24' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Resort', name: 'Mimpi Resort Menjangan', telephone: '+62 362 94497', email: 'info@mimpi.com',
      address: { '@type': 'PostalAddress', streetAddress: 'Jl. Mimpi, Batuampar', addressLocality: 'Gerokgak', addressRegion: 'Bali', postalCode: '81155', addressCountry: 'ID' },
    },
    {
      '@type': 'Resort', name: 'Mimpi Resort Tulamben', telephone: '+62 363 21642', email: 'info@mimpi.com',
      address: { '@type': 'PostalAddress', streetAddress: 'Jl. Tulamben', addressLocality: 'Karangasem', addressRegion: 'Bali', postalCode: '80853', addressCountry: 'ID' },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Before first paint: lets the CSS hide the hero copy that Motion.js reveals on load. */}
        <script dangerouslySetInnerHTML={{ __html: "if(matchMedia('(prefers-reduced-motion: no-preference)').matches)document.documentElement.classList.add('motion-ok')" }} />
      </head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
