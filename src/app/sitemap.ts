import type { MetadataRoute } from 'next';
import { getSiteData } from '@/lib/site-data.server';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  const data = await getSiteData();
  const staticEntries = data.pages.filter((page) => page.published).map((page) => ({
    url: `${baseUrl}${page.slug === 'index' ? '' : `/${page.slug}`}`,
    lastModified: page.updatedAt ? new Date(page.updatedAt) : new Date(),
    changeFrequency: page.slug === 'index' ? 'weekly' as const : 'monthly' as const,
    priority: page.slug === 'index' ? 1 : 0.8,
  }));
  const projectEntries = data.projects.filter((project) => project.published).map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));
  return [...staticEntries, ...projectEntries];
}
