import Script from 'next/script';
import legacyPages from '@/content/legacy-pages.json';
import type { SiteData } from '@/lib/site-data';
import { apiUrl } from '@/lib/site-data';

export function LegacySite({ slug, data }: { slug: string; data: SiteData }) {
  const bootstrap = JSON.stringify(data).replace(/</g, '\\u003c');
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.__GB_CMS__=${bootstrap};window.__GB_API_URL__=${JSON.stringify(apiUrl)};`,
        }}
      />
      <div
        dangerouslySetInnerHTML={{
          __html: legacyPages[slug as keyof typeof legacyPages],
        }}
      />
      <Script src="/legacy.js" strategy="afterInteractive" />
    </>
  );
}
