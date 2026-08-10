'use client';

import { useEffect, useState } from 'react';
import { adminFetch } from '@/lib/admin-api';

export default function Dashboard() {
  const [counts, setCounts] = useState({ projects: 0, services: 0, pages: 0, media: 0, inquiries: 0 });
  useEffect(() => { Promise.all([
    adminFetch<unknown[]>('/admin/projects'), adminFetch<unknown[]>('/admin/services'), adminFetch<unknown[]>('/admin/pages'),
    adminFetch<unknown[]>('/admin/assets'), adminFetch<unknown[]>('/admin/inquiries'),
  ]).then(([projects, services, pages, media, inquiries]) => setCounts({ projects: projects.length, services: services.length, pages: pages.length, media: media.length, inquiries: inquiries.length })); }, []);
  return <><div className="gb-admin-top"><div><h1>Website overview</h1><p>Your dynamic content at a glance.</p></div><a className="gb-admin-link" href="/" target="_blank">View live website ↗</a></div><div className="gb-admin-grid">{Object.entries(counts).map(([label, value]) => <div className="gb-admin-card gb-admin-stat" key={label}><small>{label}</small><b>{value}</b></div>)}</div><div className="gb-admin-card" style={{ marginTop: 20 }}><h2>Content management is ready</h2><p>Use Projects for case studies and galleries, Services for the Capabilities lifecycle, Pages & SEO for public page copy and search metadata, Media for uploads, and Settings for company-wide contact and brand details.</p></div></>;
}
