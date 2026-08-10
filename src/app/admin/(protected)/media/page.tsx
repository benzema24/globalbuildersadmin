'use client';

/* eslint-disable @next/next/no-img-element */

import { FormEvent, useEffect, useState } from 'react';
import { adminFetch, mediaUrl } from '@/lib/admin-api';

interface Asset { id: string; originalName: string; url: string; altText: string; size: number; mimeType: string; }

export default function MediaAdmin() {
  const [assets, setAssets] = useState<Asset[]>([]); const [message, setMessage] = useState(''); const [busy, setBusy] = useState(false);
  const load = () => adminFetch<Asset[]>('/admin/assets').then(setAssets); useEffect(() => { void load(); }, []);
  async function upload(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setBusy(true); setMessage(''); const form = new FormData(event.currentTarget); try { await adminFetch('/admin/assets', { method: 'POST', body: form }); event.currentTarget.reset(); load(); setMessage('Image uploaded successfully.'); } catch (reason) { setMessage(reason instanceof Error ? reason.message : 'Upload failed.'); } finally { setBusy(false); } }
  async function remove(asset: Asset) { if (!window.confirm(`Delete “${asset.originalName}”? Existing project references will need a replacement image.`)) return; await adminFetch(`/admin/assets/${asset.id}`, { method: 'DELETE' }); load(); }
  return <><div className="gb-admin-top"><div><h1>Media library</h1><p>Upload project/page images and company-profile PDFs. Files may be up to 10 MB.</p></div></div><form className="gb-admin-card gb-admin-form" onSubmit={upload} style={{ marginBottom: 20 }}><div className="gb-admin-form-grid"><div className="gb-admin-field"><label>Image or PDF</label><input name="file" type="file" accept="image/jpeg,image/png,image/webp,image/gif,application/pdf" required /></div><div className="gb-admin-field"><label>Alternative text / document label</label><input name="altText" placeholder="Describe the image or document" /></div></div>{message && <div className={message.includes('success') ? 'gb-admin-success' : 'gb-admin-error'}>{message}</div>}<div><button className="gb-admin-button" disabled={busy}>{busy ? 'Uploading…' : 'Upload file'}</button></div></form><div className="gb-admin-media">{assets.map((asset) => <article className="gb-admin-media-item" key={asset.id}>{asset.mimeType === 'application/pdf' ? <div style={{ height: 150, display: 'grid', placeItems: 'center', color: '#4a9c38', fontSize: 34, fontWeight: 900, background: '#e9ede7' }}>PDF</div> : <img src={mediaUrl(asset.url)} alt={asset.altText} />}<div><b>{asset.originalName}</b><small>{asset.url}</small><small>{Math.round(Number(asset.size) / 1024)} KB</small><div style={{ display: 'flex', gap: 7, padding: '10px 0 0' }}><button className="gb-admin-button secondary" onClick={() => { navigator.clipboard.writeText(asset.url); setMessage('URL copied successfully.'); }}>Copy URL</button><button className="gb-admin-button danger" onClick={() => remove(asset)}>Delete</button></div></div></article>)}</div>{!assets.length && <div className="gb-admin-empty">No uploaded files yet. The preserved website assets remain available under /legacy-assets.</div>}</>;
}
