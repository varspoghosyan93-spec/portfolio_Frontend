import type { Metadata, Viewport } from 'next';
import './globals.css';
import { site } from '@/data/content';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | ${site.role} (React, Next.js, TypeScript)`,
  description: `${site.name}: ${site.headline} ${site.availability}.`,
  alternates: { canonical: '/' },
  openGraph: {
    title: `${site.name} | ${site.role}`,
    description: site.headline,
    url: site.url,
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: `${site.name}, ${site.role}` }],
  },
  twitter: { card: 'summary_large_image', title: `${site.name} | ${site.role}`, description: site.headline, images: ['/og.png'] },
};

export const viewport: Viewport = { themeColor: '#0b1220', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
