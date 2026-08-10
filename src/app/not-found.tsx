import Link from 'next/link';

export default function NotFound() {
  return <main className="gb-root"><section className="gb-phero" style={{ minHeight: '75vh', display: 'grid', placeItems: 'center' }}><div className="gb-wrap gb-center"><span className="gb-eyebrow">404</span><h1>Page Not Found</h1><p>The page you requested is not available.</p><Link className="gb-btn primary" style={{ marginTop: 24 }} href="/">Return Home</Link></div></section></main>;
}
