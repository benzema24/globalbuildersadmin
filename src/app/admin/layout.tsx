import type { Metadata } from 'next';
import './admin.css';

export const metadata: Metadata = {
  title: 'Administration — Global Builders',
  robots: { index: false, follow: false, noarchive: true },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="gb-admin">{children}</div>;
}
