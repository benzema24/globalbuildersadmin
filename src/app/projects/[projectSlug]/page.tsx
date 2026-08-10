import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PublicFooter, PublicHeader } from '@/components/public-chrome';
import { absoluteAssetUrl } from '@/lib/site-data';
import { getProject, getSiteData } from '@/lib/site-data.server';

/* eslint-disable @next/next/no-img-element */

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ projectSlug: string }> }): Promise<Metadata> {
  const project = await getProject((await params).projectSlug);
  if (!project) return {};
  const image = absoluteAssetUrl(project.heroImageUrl);
  return {
    title: project.seoTitle ?? project.title,
    description: project.seoDescription ?? project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: 'article', title: project.seoTitle ?? project.title,
      description: project.seoDescription ?? project.summary,
      url: `/projects/${project.slug}`,
      images: image ? [{ url: image, alt: project.title }] : undefined,
    },
    twitter: { card: 'summary_large_image', title: project.title, description: project.summary, images: image ? [image] : undefined },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ projectSlug: string }> }) {
  const { projectSlug } = await params;
  const [data, project] = await Promise.all([getSiteData(), getProject(projectSlug)]);
  if (!project) notFound();
  const image = absoluteAssetUrl(project.heroImageUrl);
  const gallery = project.gallery.map(absoluteAssetUrl).filter((item): item is string => Boolean(item));
  const schema = {
    '@context': 'https://schema.org', '@type': 'Project', name: project.title,
    description: project.summary, location: project.location, image,
    url: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'}/projects/${project.slug}`,
    memberOf: { '@type': 'Organization', name: data.settings.legalName },
  };
  return (
    <div className="gb-root gb-project-detail">
      <PublicHeader settings={data.settings} />
      <main>
        <section className="gb-phero">
          <div className="gb-wrap">
            <div className="gb-crumb"><Link href="/">Home</Link><span>›</span><Link href="/projects">Projects</Link><span>›</span><span>{project.title}</span></div>
            <span className="gb-eyebrow">{project.category} · {project.country}</span>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
          </div>
        </section>
        <section className="gb-section">
          <div className="gb-wrap gb-split gb-project-lead">
            <div className="gb-visual">{image && <img src={image} alt={project.title} />}</div>
            <div>
              <span className="gb-eyebrow">Project Profile</span>
              <h2 className="gb-h2">Infrastructure Delivered at Scale</h2>
              <p className="gb-lead">{project.body ?? project.summary}</p>
              <div className="gb-project-facts">
                <div><small>Location</small><b>{project.location}, {project.country}</b></div>
                <div><small>Sector</small><b>{project.sector}</b></div>
                <div><small>Category</small><b>{project.category}</b></div>
                <div><small>Status</small><b>{project.status}</b></div>
                {project.client && <div><small>Client</small><b>{project.client}</b></div>}
                {project.completionDate && <div><small>Completion date</small><b>{project.completionDate}</b></div>}
                {project.year && <div><small>Year</small><b>{project.year}</b></div>}
              </div>
            </div>
          </div>
        </section>
        <section className="gb-section soft">
          <div className="gb-wrap">
            <span className="gb-eyebrow">Delivery Scope</span>
            <h2 className="gb-h2">Programme Components</h2>
            <div className="gb-grid c3 gb-project-scope">
              {project.scope.map((item, index) => <div className="gb-card topline" key={item}><span className="gb-project-number">{String(index + 1).padStart(2, '0')}</span><h3>{item}</h3><p>Integrated within the project&apos;s coordinated engineering, procurement and construction programme.</p></div>)}
            </div>
          </div>
        </section>
        {gallery.length > 0 && <section className="gb-section"><div className="gb-wrap"><span className="gb-eyebrow">Gallery</span><h2 className="gb-h2">Project Images</h2><div className="gb-project-gallery">{gallery.map((url, index) => <img key={url} src={url} alt={`${project.title} — image ${index + 1}`} loading="lazy" />)}</div></div></section>}
        <section className="gb-section gb-cta"><div className="gb-wrap gb-center"><span className="gb-eyebrow" style={{ color: '#E8B563' }}>Discuss a Programme</span><h2 className="gb-h2" style={{ color: '#fff' }}>Request the Full Project Case Study</h2><p className="gb-lead">Speak with our team about project references, tender participation or delivery partnerships.</p><div style={{ marginTop: 28 }}><a className="gb-btn light" href={`/contact?project=${project.slug}`}>Contact Global Builders</a></div></div></section>
      </main>
      <PublicFooter settings={data.settings} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  );
}
