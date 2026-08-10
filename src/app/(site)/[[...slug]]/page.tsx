import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LegacySite } from '@/components/legacy-site';
import { absoluteAssetUrl } from '@/lib/site-data';
import { getSiteData } from '@/lib/site-data.server';

export const dynamic = 'force-dynamic';

const allowedPages = ['index', 'about', 'sectors', 'projects', 'capabilities', 'digital', 'hse', 'contact'];

function toPageSlug(segments?: string[]) {
  if (!segments?.length) return 'index';
  if (segments.length !== 1 || !allowedPages.includes(segments[0])) return null;
  return segments[0];
}

export async function generateStaticParams() {
  return [{ slug: undefined }, ...allowedPages.slice(1).map((slug) => ({ slug: [slug] }))];
}

export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const slug = toPageSlug((await params).slug);
  if (!slug) return {};
  const data = await getSiteData();
  const page = data.pages.find((item) => item.slug === slug);
  const path = slug === 'index' ? '/' : `/${slug}`;
  const image = absoluteAssetUrl(data.settings.socialImageUrl);
  return {
    title: { absolute: page?.seoTitle ?? data.settings.defaultSeoTitle },
    description: page?.seoDescription ?? data.settings.defaultSeoDescription,
    alternates: { canonical: path },
    openGraph: {
      title: page?.seoTitle ?? data.settings.defaultSeoTitle,
      description: page?.seoDescription ?? data.settings.defaultSeoDescription,
      url: path,
      images: image ? [{ url: image, width: 1200, height: 630, alt: data.settings.siteName }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: page?.seoTitle ?? data.settings.defaultSeoTitle,
      description: page?.seoDescription ?? data.settings.defaultSeoDescription,
      images: image ? [image] : undefined,
    },
  };
}

export default async function PublicPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const slug = toPageSlug((await params).slug);
  if (!slug) notFound();
  const data = await getSiteData();
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: data.settings.legalName,
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
    email: data.settings.email,
    telephone: data.settings.phone,
    address: { '@type': 'PostalAddress', addressLocality: 'Abu Dhabi', addressCountry: 'AE' },
    description: data.settings.description,
  };
  return (
    <>
      <LegacySite slug={slug} data={data} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
    </>
  );
}
