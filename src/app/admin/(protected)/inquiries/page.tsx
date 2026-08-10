'use client';

import { useEffect, useState } from 'react';
import { adminFetch } from '@/lib/admin-api';

interface Inquiry { id: string; name: string; organization: string | null; email: string; sector: string | null; purpose: string | null; message: string | null; status: 'NEW' | 'CONTACTED' | 'CLOSED'; createdAt: string; }

export default function InquiriesAdmin() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]); const load = () => adminFetch<Inquiry[]>('/admin/inquiries').then(setInquiries); useEffect(() => { void load(); }, []);
  async function status(id: string, value: Inquiry['status']) { await adminFetch(`/admin/inquiries/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status: value }) }); load(); }
  return <><div className="gb-admin-top"><div><h1>Inquiries</h1><p>Requests submitted through the contact and company-profile forms.</p></div></div><div className="gb-admin-table-wrap"><table className="gb-admin-table"><thead><tr><th>Date</th><th>Contact</th><th>Request</th><th>Message</th><th>Status</th></tr></thead><tbody>{inquiries.map((item) => <tr key={item.id}><td>{new Date(item.createdAt).toLocaleDateString()}</td><td><b>{item.name}</b><small style={{ display: 'block' }}>{item.organization}</small><a className="gb-admin-link" href={`mailto:${item.email}`}>{item.email}</a></td><td>{item.purpose}<small style={{ display: 'block' }}>{item.sector}</small></td><td style={{ maxWidth: 320 }}>{item.message ?? '—'}</td><td><select value={item.status} onChange={(e) => status(item.id, e.target.value as Inquiry['status'])}><option value="NEW">New</option><option value="CONTACTED">Contacted</option><option value="CLOSED">Closed</option></select></td></tr>)}</tbody></table>{!inquiries.length && <div className="gb-admin-empty">No inquiries have been received yet.</div>}</div></>;
}
