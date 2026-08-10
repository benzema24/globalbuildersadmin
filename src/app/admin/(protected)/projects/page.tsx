'use client';

/* eslint-disable @next/next/no-img-element */

import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { adminFetch, mediaUrl } from '@/lib/admin-api';
import type { CmsProject } from '@/lib/site-data';

type ProjectDraft = Omit<CmsProject, 'id'> & { id?: string };
const emptyProject: ProjectDraft = {
  slug: '', title: '', summary: '', body: '', sector: 'Aviation', category: 'Aviation', location: '', country: '',
  status: 'Under Development', year: '', client: '', completionDate: '', valueLabel: '', scope: [], heroImageUrl: '', gallery: [],
  featured: false, published: true, sortOrder: 0, seoTitle: '', seoDescription: '',
};

export default function ProjectsAdmin() {
  const [projects, setProjects] = useState<CmsProject[]>([]);
  const [editing, setEditing] = useState<ProjectDraft | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const load = () => adminFetch<CmsProject[]>('/admin/projects').then(setProjects).catch((reason) => setError(reason.message));
  useEffect(() => { void load(); }, []);

  function field<K extends keyof ProjectDraft>(key: K, value: ProjectDraft[K]) {
    setEditing((current) => current ? { ...current, [key]: value } : current);
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    if (!editing) return;
    setBusy(true); setError('');
    const payload = {
      slug: editing.slug, title: editing.title, summary: editing.summary,
      body: editing.body || null, year: editing.year || null, client: editing.client || null, completionDate: editing.completionDate || null,
      valueLabel: editing.valueLabel || null, heroImageUrl: editing.heroImageUrl || null,
      seoTitle: editing.seoTitle || null, seoDescription: editing.seoDescription || null,
      sector: editing.sector, category: editing.category, location: editing.location, country: editing.country, status: editing.status,
      scope: editing.scope, gallery: editing.gallery, featured: editing.featured,
      published: editing.published, sortOrder: editing.sortOrder,
    };
    try {
      await adminFetch(editing.id ? `/admin/projects/${editing.id}` : '/admin/projects', { method: editing.id ? 'PATCH' : 'POST', body: JSON.stringify(payload) });
      setEditing(null); load();
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to save project.'); }
    finally { setBusy(false); }
  }

  async function remove(project: CmsProject) {
    if (!window.confirm(`Delete “${project.title}”? This cannot be undone.`)) return;
    await adminFetch(`/admin/projects/${project.id}`, { method: 'DELETE' }); load();
  }

  return <>
    <div className="gb-admin-top"><div><h1>Projects</h1><p>Manage project case studies, images, publication and search metadata.</p></div><Link className="gb-admin-link" href="/admin/media">Open media library →</Link></div>
    {error && <div className="gb-admin-error" style={{ marginBottom: 14 }}>{error}</div>}
    <div className="gb-admin-toolbar"><span>{projects.length} projects</span><button className="gb-admin-button" onClick={() => setEditing({ ...emptyProject, sortOrder: projects.length + 1 })}>Add project</button></div>
    <div className="gb-admin-table-wrap"><table className="gb-admin-table"><thead><tr><th>Project</th><th>Category</th><th>Client</th><th>Completion</th><th>Published</th><th>Actions</th></tr></thead><tbody>{projects.map((project) => <tr key={project.id}><td><div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>{project.heroImageUrl ? <img className="gb-admin-thumb" src={mediaUrl(project.heroImageUrl)} alt="" /> : <span className="gb-admin-thumb" />}<div><b>{project.title}</b><small style={{ display: 'block', color: '#7d858d' }}>/{project.slug}</small></div></div></td><td>{project.category}<small style={{ display: 'block' }}>{project.sector}</small></td><td>{project.client || '—'}</td><td>{project.completionDate || '—'}</td><td><span className={`gb-admin-badge ${project.published ? '' : 'draft'}`}>{project.published ? 'Live' : 'Draft'}</span></td><td><div style={{ display: 'flex', gap: 8 }}><button className="gb-admin-button secondary" onClick={() => setEditing({ ...project })}>Edit</button><button className="gb-admin-button danger" onClick={() => remove(project)}>Delete</button></div></td></tr>)}</tbody></table>{!projects.length && <div className="gb-admin-empty">No projects yet.</div>}</div>
    {editing && <div className="gb-admin-modal" role="dialog" aria-modal="true"><form className="gb-admin-modal-panel gb-admin-form" onSubmit={save}><div className="gb-admin-modal-head"><div><h2>{editing.id ? 'Edit project' : 'New project'}</h2><p>Changes appear on the Projects page after saving.</p></div><button type="button" className="gb-admin-close" aria-label="Close" onClick={() => setEditing(null)}>×</button></div><div className="gb-admin-form-grid">
      <div className="gb-admin-field"><label>Title</label><input value={editing.title} onChange={(e) => field('title', e.target.value)} required /></div>
      <div className="gb-admin-field"><label>URL slug</label><input value={editing.slug} onChange={(e) => field('slug', e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''))} required /></div>
      <div className="gb-admin-field full"><label>Summary</label><textarea value={editing.summary} onChange={(e) => field('summary', e.target.value)} required /></div>
      <div className="gb-admin-field full"><label>Full description</label><textarea value={editing.body ?? ''} onChange={(e) => field('body', e.target.value)} /></div>
      <div className="gb-admin-field"><label>Sector</label><select value={editing.sector} onChange={(e) => field('sector', e.target.value)}><option>Aviation</option><option>Marine</option><option>Transportation</option><option>Buildings</option><option>Infrastructure</option></select></div>
      <div className="gb-admin-field"><label>Category</label><input list="project-categories" value={editing.category} onChange={(e) => field('category', e.target.value)} required /><datalist id="project-categories">{Array.from(new Set(projects.map((project) => project.category))).map((category) => <option value={category} key={category} />)}</datalist></div>
      <div className="gb-admin-field"><label>Status</label><input value={editing.status} onChange={(e) => field('status', e.target.value)} required /></div>
      <div className="gb-admin-field"><label>Location</label><input value={editing.location} onChange={(e) => field('location', e.target.value)} required /></div>
      <div className="gb-admin-field"><label>Country</label><input value={editing.country} onChange={(e) => field('country', e.target.value)} required /></div>
      <div className="gb-admin-field"><label>Year</label><input value={editing.year ?? ''} onChange={(e) => field('year', e.target.value)} /></div>
      <div className="gb-admin-field"><label>Client</label><input value={editing.client ?? ''} onChange={(e) => field('client', e.target.value)} /></div>
      <div className="gb-admin-field"><label>Completion date</label><input type="date" value={editing.completionDate ?? ''} onChange={(e) => field('completionDate', e.target.value)} /></div>
      <div className="gb-admin-field full"><label>Scope — one item per line</label><textarea value={editing.scope.join('\n')} onChange={(e) => field('scope', e.target.value.split('\n').map((item) => item.trim()).filter(Boolean))} /></div>
      <div className="gb-admin-field full"><label>Hero image URL</label><input value={editing.heroImageUrl ?? ''} onChange={(e) => field('heroImageUrl', e.target.value)} placeholder="/uploads/image.jpg or /legacy-assets/image.jpg" />{editing.heroImageUrl && <img src={mediaUrl(editing.heroImageUrl)} alt="Preview" style={{ width: '100%', maxHeight: 230, objectFit: 'cover', borderRadius: 10 }} />}</div>
      <div className="gb-admin-field full"><label>Gallery image URLs — one per line</label><textarea value={editing.gallery.join('\n')} onChange={(e) => field('gallery', e.target.value.split('\n').map((item) => item.trim()).filter(Boolean))} /></div>
      <div className="gb-admin-field"><label>Sort order</label><input type="number" min="0" value={editing.sortOrder} onChange={(e) => field('sortOrder', Number(e.target.value))} /></div>
      <div className="gb-admin-field"><label>Optional value label</label><input value={editing.valueLabel ?? ''} onChange={(e) => field('valueLabel', e.target.value)} /></div>
      <div className="gb-admin-field full"><label>SEO title (maximum 70 characters)</label><input maxLength={70} value={editing.seoTitle ?? ''} onChange={(e) => field('seoTitle', e.target.value)} /></div>
      <div className="gb-admin-field full"><label>SEO description (maximum 170 characters)</label><textarea maxLength={170} value={editing.seoDescription ?? ''} onChange={(e) => field('seoDescription', e.target.value)} /></div>
      <label className="gb-admin-check"><input type="checkbox" checked={editing.featured} onChange={(e) => field('featured', e.target.checked)} /> Featured on homepage (lowest sort order is shown first)</label>
      <label className="gb-admin-check"><input type="checkbox" checked={editing.published} onChange={(e) => field('published', e.target.checked)} /> Published on website</label>
    </div>{error && <div className="gb-admin-error">{error}</div>}<div className="gb-admin-actions"><button type="button" className="gb-admin-button secondary" onClick={() => setEditing(null)}>Cancel</button><button className="gb-admin-button" disabled={busy}>{busy ? 'Saving…' : 'Save project'}</button></div></form></div>}
  </>;
}
