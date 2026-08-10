import { apiUrl } from './site-data';

export async function adminFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${apiUrl}${path}`, {
    ...init,
    credentials: 'include',
    headers: init.body instanceof FormData ? init.headers : { 'Content-Type': 'application/json', ...init.headers },
  });
  if (response.status === 401 && typeof window !== 'undefined' && !window.location.pathname.endsWith('/login')) {
    window.location.replace(new URL('/admin/login', window.location.origin));
  }
  if (!response.ok) {
    const payload = await response.json().catch(() => null) as { message?: string | string[] } | null;
    const message = Array.isArray(payload?.message) ? payload.message.join(', ') : payload?.message;
    throw new Error(message ?? `Request failed (${response.status})`);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export function mediaUrl(url: string | null | undefined) {
  if (!url) return '';
  if (/^https?:\/\//.test(url)) return url;
  if (!url.startsWith('/uploads/')) return url;
  if (/^https?:\/\//.test(apiUrl)) return `${new URL(apiUrl).origin}${url}`;
  return url;
}
