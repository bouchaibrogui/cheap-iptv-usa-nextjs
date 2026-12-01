import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { orgJsonLd, websiteJsonLd } from '@/components/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://cheap-iptv-usa.com'),
  title: {
    default: 'Cheap IPTV USA | Budget IPTV from $14.99/mo',
    template: '%s | Cheap IPTV USA',
  },
  description:
    'Cheap IPTV in the USA from $14.99 a month: live channels, movies and series in HD and 4K, sports and PPV on Premium. Free 24-hour trial — pay only when you are 100% convinced.',
  keywords: ['cheap iptv usa', 'cheap iptv subscription', 'budget iptv usa', 'iptv free trial', 'affordable iptv', 'low cost iptv'],
  alternates: {
    canonical: 'https://cheap-iptv-usa.com/',
    languages: { en: 'https://cheap-iptv-usa.com/' },
  },
  openGraph: {
    type: 'website',
    url: 'https://cheap-iptv-usa.com/',
    siteName: 'Cheap IPTV USA',
    title: 'Cheap IPTV USA | Budget IPTV from $14.99/mo',
    description: 'Budget IPTV in the USA from $14.99 a month. Live channels, movies, series, sports and PPV. Free 24-hour trial.',
    images: [{ url: '/hero-cheap-usa.jpg', width: 1600, height: 900, alt: 'Cheap IPTV USA — budget IPTV with live channels, movies and sports in the USA' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cheap IPTV USA | Budget IPTV from $14.99/mo',
    description: 'Budget IPTV in the USA from $14.99 a month. Free 24-hour trial.',
    images: ['/hero-cheap-usa.jpg'],
  },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/logo-cheap-iptv-usa.svg', type: 'image/svg+xml' }], apple: '/logo-cheap-iptv-usa.svg' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[orgJsonLd(), websiteJsonLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
