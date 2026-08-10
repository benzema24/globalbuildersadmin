import 'server-only';
import { fallbackSiteData, type CmsProject, type SiteData } from './site-data';
import { queryBus } from '@/server/cqrs/handlers';
import { GetSiteQuery } from '@/server/cqrs/messages';

export async function getSiteData(): Promise<SiteData> {
  try {
    return await queryBus.execute(new GetSiteQuery());
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.warn('Using bundled CMS fallback content.', error);
    }
    return fallbackSiteData;
  }
}

export async function getProject(
  slug: string,
): Promise<CmsProject | undefined> {
  const data = await getSiteData();
  return data.projects.find(
    (project) => project.slug === slug && project.published,
  );
}
