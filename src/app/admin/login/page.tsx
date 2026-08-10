'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { adminFetch } from '@/lib/admin-api';

export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError('');
    const form = new FormData(event.currentTarget);
    try {
      await adminFetch('/auth/login', { method: 'POST', body: JSON.stringify({ email: form.get('email'), password: form.get('password') }) });
      router.replace('/admin');
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to sign in.'); }
    finally { setBusy(false); }
  }
  return <div className="gb-admin-login"><form className="gb-admin-login-card gb-admin-form" onSubmit={submit}><div className="gb-admin-login-mark">GB</div><div><h1>Administrator sign in</h1><p>Manage public content, projects, images and SEO.</p></div>{error && <div className="gb-admin-error">{error}</div>}<div className="gb-admin-field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="username" /></div><div className="gb-admin-field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" minLength={8} required autoComplete="current-password" /></div><button className="gb-admin-button" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button><Link href="/" className="gb-admin-link" style={{ textAlign: 'center' }}>Back to website</Link></form></div>;
}
