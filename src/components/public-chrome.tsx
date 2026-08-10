import type { CmsSettings } from '@/lib/site-data';
import Link from 'next/link';

/* eslint-disable @next/next/no-img-element */

export function PublicHeader({ settings }: { settings: CmsSettings }) {
  const navigation = settings.navigation.length ? settings.navigation : [
    { label: 'Home', href: '/' }, { label: 'About', href: '/about' },
    { label: 'Sectors', href: '/sectors' }, { label: 'Projects', href: '/projects' },
    { label: 'Capabilities', href: '/capabilities' }, { label: 'Digital & BIM', href: '/digital' },
    { label: 'HSE & Sustainability', href: '/hse' },
  ];
  return (
    <header className="gb-header scrolled gb-detail-header">
      <div className="gb-wrap gb-nav">
        <Link href="/" className="gb-logo">
          {/* The source logo is preserved as a raster brand asset from the existing site. */}
          <img className="gb-logoimg" src={settings.logoUrl ?? '/legacy-assets/b768fb339feb8f98.png'} alt={settings.siteName} />
        </Link>
        <ul className="gb-links">
          {navigation.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}
        </ul>
        <Link className="gb-btn primary" href="/contact">Contact Us</Link>
      </div>
    </header>
  );
}

export function PublicFooter({ settings }: { settings: CmsSettings }) {
  return (
    <footer className="gb-footer">
      <div className="gb-wrap">
        <div className="gb-fgrid">
          <div>
            <span className="gb-flogo"><img src={settings.footerLogoUrl ?? '/legacy-assets/ebc946aa40ade5cb.png'} alt={settings.siteName} /></span>
            <p style={{ marginTop: 18, maxWidth: 320 }}>{settings.description}</p>
          </div>
          <div><h4>Quick Links</h4><ul><li><Link href="/about">About</Link></li><li><Link href="/sectors">Sectors</Link></li><li><Link href="/projects">Projects</Link></li><li><Link href="/capabilities">Capabilities</Link></li><li><Link href="/contact">Contact</Link></li></ul></div>
          <div><h4>Sectors</h4><ul><li><Link href="/sectors#aviation">Aviation Infrastructure</Link></li><li><Link href="/sectors#marine">Marine Infrastructure</Link></li><li><Link href="/sectors#transport">Transportation & Highways</Link></li><li><Link href="/sectors#buildings">Buildings</Link></li></ul></div>
          <div><h4>Contact</h4><ul className="gb-fcontact"><li>{settings.address}</li><li><a href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a></li><li><a href={`mailto:${settings.email}`}>{settings.email}</a></li></ul></div>
        </div>
        <div className="gb-copy"><span>© {new Date().getFullYear()} {settings.legalName}. All rights reserved.</span><span>Headquartered in Abu Dhabi · Delivering Across the Middle East & Africa</span></div>
      </div>
    </footer>
  );
}
