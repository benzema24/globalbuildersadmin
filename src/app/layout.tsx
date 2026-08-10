import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import './legacy.css';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Global Builders — International Infrastructure & EPC Contractor',
    template: '%s | Global Builders',
  },
  description: 'International infrastructure and EPC contractor headquartered in Abu Dhabi, delivering aviation, marine, transportation and building programmes across the Middle East and Africa.',
  applicationName: 'Global Builders',
  category: 'construction',
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png', sizes: '64x64' }],
    shortcut: '/favicon.png',
    apple: [{ url: '/favicon.png', type: 'image/png', sizes: '64x64' }],
  },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    siteName: 'Global Builders',
    title: 'Global Builders — International Infrastructure & EPC Contractor',
    description: 'Delivering aviation, marine, transportation and building programmes across the Middle East and Africa.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Global Builders — Building the Future of Infrastructure' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Global Builders',
    description: 'International infrastructure and EPC contractor headquartered in Abu Dhabi.',
    images: ['/og.png'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
