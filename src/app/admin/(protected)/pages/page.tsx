'use client';

import { FormEvent, useEffect, useState } from 'react';
import { adminFetch } from '@/lib/admin-api';
import type { CmsPage } from '@/lib/site-data';

export default function PagesAdmin() {
  const [pages, setPages] = useState<CmsPage[]>([]);
  const [page, setPage] = useState<CmsPage | null>(null);
  const [overrides, setOverrides] = useState('[]');
  const [message, setMessage] = useState('');
  useEffect(() => { void adminFetch<CmsPage[]>('/admin/pages').then((items) => { setPages(items); if (items[0]) { setPage(items[0]); setOverrides(JSON.stringify(items[0].content.overrides ?? [], null, 2)); } }); }, []);
  function select(slug: string) { const next = pages.find((item) => item.slug === slug) ?? null; setPage(next); setOverrides(JSON.stringify(next?.content.overrides ?? [], null, 2)); setMessage(''); }
  async function save(event: FormEvent) {
    event.preventDefault(); if (!page) return; setMessage('');
    try {
      const parsed = JSON.parse(overrides) as unknown[];
      const updated = await adminFetch<CmsPage>(`/admin/pages/${page.slug}`, { method: 'PATCH', body: JSON.stringify({
        label: page.label, heroEyebrow: page.heroEyebrow, heroTitle: page.heroTitle, heroIntro: page.heroIntro,
        seoTitle: page.seoTitle, seoDescription: page.seoDescription, published: page.published,
        content: { ...page.content, overrides: parsed },
      }) });
      setPage(updated); setPages((items) => items.map((item) => item.slug === updated.slug ? updated : item)); setMessage('Saved successfully.');
    } catch (reason) { setMessage(reason instanceof Error ? reason.message : 'Unable to save page.'); }
  }
  const set = <K extends keyof CmsPage>(key: K, value: CmsPage[K]) => setPage((current) => current ? { ...current, [key]: value } : current);
  return <><div className="gb-admin-top"><div><h1>Pages & SEO</h1><p>Edit each page&apos;s hero copy, search appearance and advanced content overrides.</p></div></div><div style={{ display: 'grid', gridTemplateColumns: '220px minmax(0, 1fr)', gap: 18 }}><div className="gb-admin-card"><h3>Website pages</h3><nav className="gb-admin-nav" style={{ margin: '0 -8px' }}>{pages.map((item) => <button key={item.slug} onClick={() => select(item.slug)} style={{ border: 0, textAlign: 'left', padding: 11, borderRadius: 8, cursor: 'pointer', fontWeight: 700, color: page?.slug === item.slug ? '#fff' : '#191e24', background: page?.slug === item.slug ? '#4a9c38' : 'transparent' }}>{item.label}</button>)}</nav></div>{page && <form className="gb-admin-card gb-admin-form" onSubmit={save}><div><h2 style={{ marginBottom: 4 }}>{page.label}</h2><p style={{ margin: 0 }}>Public URL: {page.slug === 'index' ? '/' : `/${page.slug}`}</p></div><div className="gb-admin-form-grid"><div className="gb-admin-field"><label>Navigation label</label><input value={page.label} onChange={(e) => set('label', e.target.value)} /></div><div className="gb-admin-field"><label>Hero eyebrow</label><input value={page.heroEyebrow ?? ''} onChange={(e) => set('heroEyebrow', e.target.value)} /></div><div className="gb-admin-field full"><label>Hero title</label><input value={page.heroTitle} onChange={(e) => set('heroTitle', e.target.value)} required /></div><div className="gb-admin-field full"><label>Hero introduction</label><textarea value={page.heroIntro} onChange={(e) => set('heroIntro', e.target.value)} required /></div><div className="gb-admin-field full"><label>SEO title · {page.seoTitle.length}/70</label><input maxLength={70} value={page.seoTitle} onChange={(e) => set('seoTitle', e.target.value)} required /></div><div className="gb-admin-field full"><label>Meta description · {page.seoDescription.length}/170</label><textarea maxLength={170} value={page.seoDescription} onChange={(e) => set('seoDescription', e.target.value)} required /></div><div className="gb-admin-field full"><label>Advanced content overrides (JSON)</label><textarea value={overrides} onChange={(e) => setOverrides(e.target.value)} style={{ minHeight: 220, fontFamily: 'ui-monospace, monospace', fontSize: 12 }} /><small>Use entries such as {`{"selector":".gb-h2","property":"text","value":"New heading"}`}. Selectors are restricted to this page.</small></div><label className="gb-admin-check"><input type="checkbox" checked={page.published} onChange={(e) => set('published', e.target.checked)} /> Published and indexable</label></div>{message && <div className={message.includes('success') ? 'gb-admin-success' : 'gb-admin-error'}>{message}</div>}<div className="gb-admin-actions"><a className="gb-admin-button secondary" href={page.slug === 'index' ? '/' : `/${page.slug}`} target="_blank">Preview</a><button className="gb-admin-button">Save page</button></div></form>}</div></>;
}
