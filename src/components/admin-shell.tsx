'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { adminFetch } from '@/lib/admin-api';

const links = [
  ['Overview', '/admin'], ['Projects', '/admin/projects'], ['Services', '/admin/services'], ['Pages & SEO', '/admin/pages'],
  ['Media', '/admin/media'], ['Inquiries', '/admin/inquiries'], ['Settings', '/admin/settings'],
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    adminFetch<{ user: unknown }>('/auth/me').then(() => setReady(true)).catch(() => router.replace('/admin/login'));
  }, [router]);
  if (!ready) return <div className="gb-admin-login"><div style={{ color: '#fff' }}>Checking your session…</div></div>;
  return (
    <div className="gb-admin-shell">
      <aside className="gb-admin-sidebar">
        <div className="gb-admin-brand"><i>GB</i><span>Website Admin</span></div>
        <nav className="gb-admin-nav">{links.map(([label, href]) => <a key={href} href={href} className={pathname === href ? 'active' : ''}>{label}</a>)}</nav>
        <footer><button onClick={async () => { await adminFetch('/auth/logout', { method: 'POST' }); router.replace('/admin/login'); }}>Sign out</button></footer>
      </aside>
      <main className="gb-admin-main">{children}</main>
    </div>
  );
}
