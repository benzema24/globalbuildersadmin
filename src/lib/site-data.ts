export interface ContentOverride {
  selector: string;
  property: 'text' | 'html' | 'src' | 'href' | 'alt';
  value: string;
}

export interface CmsPage {
  id?: string;
  slug: string;
  label: string;
  heroEyebrow: string | null;
  heroTitle: string;
  heroIntro: string;
  content: { overrides?: ContentOverride[] } & Record<string, unknown>;
  seoTitle: string;
  seoDescription: string;
  published: boolean;
  updatedAt?: string;
}

export interface CmsProject {
  id: string;
  slug: string;
  title: string;
  summary: string;
  body: string | null;
  sector: string;
  category: string;
  location: string;
  country: string;
  status: string;
  year: string | null;
  client: string | null;
  completionDate: string | null;
  valueLabel: string | null;
  scope: string[];
  heroImageUrl: string | null;
  gallery: string[];
  featured: boolean;
  published: boolean;
  sortOrder: number;
  seoTitle: string | null;
  seoDescription: string | null;
}

export interface CmsService {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  category: string;
  features: string[];
  imageUrl: string | null;
  published: boolean;
  sortOrder: number;
  seoTitle: string | null;
  seoDescription: string | null;
}

export interface CmsSettings {
  siteName: string;
  legalName: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  companyProfileUrl: string | null;
  logoUrl: string | null;
  footerLogoUrl: string | null;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  socialImageUrl: string | null;
  socialLinks: Record<string, string>;
  navigation: Array<{ label: string; href: string }>;
}

export interface SiteData {
  settings: CmsSettings;
  pages: CmsPage[];
  projects: CmsProject[];
  services: CmsService[];
}

const pageSeeds: Array<Omit<CmsPage, 'content' | 'published'>> = [
  ['index', 'Home', 'International Infrastructure & EPC Contractor', 'Building the Future of Infrastructure', 'Global Builders is an international infrastructure and EPC contractor delivering aviation, marine, transportation, buildings, and national infrastructure programmes across the Middle East and Africa.', 'Global Builders — International Infrastructure & EPC Contractor', 'International infrastructure and EPC contractor headquartered in Abu Dhabi, delivering aviation, marine, transportation and building programmes across the Middle East and Africa.'],
  ['about', 'About', 'About Global Builders', 'A Multidisciplinary EPC Organization Built for National Programmes', 'Global Builders has evolved from airport-focused projects into a multidisciplinary engineering, procurement and construction company delivering transformative infrastructure across aviation, marine, transportation and urban development.', 'About — Global Builders', 'Learn about Global Builders, its governance, vision, values and multidisciplinary EPC delivery capability.'],
  ['sectors', 'Sectors', 'Where We Deliver', 'Sector Expertise', "Four core sectors, one integrated EPC delivery model. Explore each sector's full scope, delivery approach and key programmes.", 'Sectors — Global Builders', 'Explore Global Builders expertise in aviation, marine, transportation, highways and buildings.'],
  ['projects', 'Projects', 'International Experience', 'Programmes & International Experience', 'A proven track record of international project delivery across the Middle East, Africa and Central Asia — in complex, multi-jurisdictional environments.', 'Projects — Global Builders', 'Explore Global Builders infrastructure and EPC programmes across the Middle East, Africa and Central Asia.'],
  ['capabilities', 'Capabilities', 'Integrated Delivery', 'Engineering, Delivery & Commercial Capability', 'Comprehensive engineering services underpinned by rigorous methodology, BIM integration and multidisciplinary technical expertise — supported by structured delivery, procurement and contract management.', 'Capabilities — Global Builders', 'Engineering, procurement, construction, project controls and commercial capability for complex infrastructure programmes.'],
  ['digital', 'Digital & BIM', 'Connected Delivery', 'Digital Engineering, BIM & Enterprise Systems', 'A comprehensive digital transformation agenda — integrating BIM workflows, enterprise systems, data analytics and emerging technologies to drive operational efficiency and project performance.', 'Digital Engineering & BIM — Global Builders', 'BIM Level 2+, digital engineering, Oracle ERP, analytics and connected project delivery at Global Builders.'],
  ['hse', 'HSE & Sustainability', 'Responsible Delivery', 'Quality, HSE & Sustainability', 'A zero-harm culture, ISO-aligned quality systems and ESG commitments integrated into project planning, procurement and delivery on every Global Builders programme.', 'HSE & Sustainability — Global Builders', 'Global Builders quality, health, safety, environment and sustainability commitments.'],
  ['contact', 'Contact', 'Get In Touch', 'Building the Future, Together', 'Global Builders is positioned as a trusted partner for governments, developers and international clients seeking a capable, compliant and committed EPC contractor for the infrastructure programmes that shape nations.', 'Contact — Global Builders', 'Contact Global Builders in Abu Dhabi to discuss tenders, project opportunities and partnerships.'],
].map(([slug, label, heroEyebrow, heroTitle, heroIntro, seoTitle, seoDescription]) => ({
  slug, label, heroEyebrow, heroTitle, heroIntro, seoTitle, seoDescription,
}));

const projectSeeds: CmsProject[] = [
  ['benghazi-international-airport', 'Benghazi International Airport', 'Aviation', 'Benghazi', 'Libya', 'Under Development', 'A greenfield international gateway for eastern Libya with capacity for 15 million passengers per year.', '/legacy-assets/613a1048a0952b65.jpg', ['Passenger terminal', 'Runways and taxiways', 'Cargo and logistics']],
  ['sheikh-zayed-international-airport', 'Sheikh Zayed International Airport', 'Aviation', 'Abu Dhabi', 'United Arab Emirates', 'Completed', 'A flagship UAE gateway delivered to world-class aviation infrastructure and systems-integration standards.', '/legacy-assets/9cfa0efaac25df92.jpg', ['Aviation infrastructure', 'Systems integration', 'Operational readiness']],
  ['nouakchott-international-airport', 'Nouakchott International Airport', 'Aviation', 'Nouakchott', 'Mauritania', 'Completed', 'Complex aviation delivery in a demanding North and West African operating environment.', '/legacy-assets/391b5f6bc9a24428.jpg', ['Terminal facilities', 'Airside works', 'Airport systems']],
  ['astana-international-airport', 'Astana International Airport', 'Aviation', 'Astana', 'Kazakhstan', 'Completed', 'A strategic Central Asian gateway executed to international standards in a challenging market.', '/legacy-assets/16e9c6a1bb063ebb.jpg', ['Terminal works', 'International standards', 'Cold-climate delivery']],
  ['sirte-international-conference-centre', 'Sirte International Conference Centre', 'Buildings', 'Sirte', 'Libya', 'Refurbishment', 'A landmark refurbishment restoring one of Libya’s most significant governmental and event venues.', '/legacy-assets/f31eb03fa06c70a8.jpg', ['Architecture and interiors', 'MEP systems', 'Security and AV']],
  ['elmerrisa-sea-port-programme', 'Elmerrisa Sea Port Programme', 'Marine', 'El Merisa Free Zone', 'Libya', 'Under Development', 'A major maritime and logistics development within the El Merisa Free Zone near Benghazi.', '/legacy-assets/da5933be528d3cd2.jpg', ['Quay walls', 'Berths', 'Port buildings']],
  ['sabha-sawknah-strategic-road', 'Sabha–Sawknah Strategic Road Project', 'Transportation', 'Sabha–Sawknah', 'Libya', 'Under Construction', 'A major 350-kilometre highway development connecting key urban, industrial and logistics areas across Libya.', '/legacy-assets/4b81b3a57fb525a5.jpg', ['Road rehabilitation', 'New construction', 'Structures and interchanges']],
  ['berbera-hospitality-development', 'Berbera Hospitality & Residential Development', 'Buildings', 'Berbera', 'Somalia', 'Completed', 'A 56,000 sqm mixed-use hospitality and residential development, completed with sustainable energy and water systems.', '/legacy-assets/ea9fe1523df69d58.jpg', ['58-key hotel', '14 residential villas', 'Sustainable systems']],
].map(([slug, title, sector, location, country, status, summary, heroImageUrl, scope], index) => ({
  id: slug as string,
  slug: slug as string,
  title: title as string,
  sector: sector as string,
  category: sector as string,
  location: location as string,
  country: country as string,
  status: status as string,
  summary: summary as string,
  heroImageUrl: heroImageUrl as string,
  scope: scope as string[],
  body: null,
  year: null,
  client: null,
  completionDate: null,
  valueLabel: null,
  gallery: [],
  featured: index === 0 || index >= 4,
  published: true,
  sortOrder: index + 1,
  seoTitle: null,
  seoDescription: summary as string,
}));

const serviceSeeds: CmsService[] = [
  {
    id: 'concept-and-masterplanning', slug: 'concept-and-masterplanning', title: 'Concept & Masterplanning',
    shortDescription: 'Programme masterplan & phasing strategy',
    description: 'Every programme starts with the masterplan, phasing strategy and stakeholder alignment that define the delivery route before detailed design begins.',
    category: 'Planning', features: ['Programme masterplan & phasing strategy', 'Stakeholder mapping and alignment', 'Tender-compliance & governance baselines'],
    imageUrl: '/legacy-assets/ecc2f24980abe8b0.jpg', published: true, sortOrder: 1, seoTitle: null, seoDescription: null,
  },
  {
    id: 'design-and-engineering', slug: 'design-and-engineering', title: 'Design & Engineering',
    shortDescription: 'Detailed designs & technical specifications',
    description: 'Concept to detailed design across infrastructure typologies, coordinated through federated BIM models with quality gates at every stage.',
    category: 'Engineering', features: ['Detailed designs & technical specifications', 'Federated BIM models with clash detection', 'Interface management across disciplines'],
    imageUrl: '/legacy-assets/f61b533e39a93e8b.jpg', published: true, sortOrder: 2, seoTitle: null, seoDescription: null,
  },
  {
    id: 'procurement', slug: 'procurement', title: 'Procurement', shortDescription: 'Pre-qualified supplier networks',
    description: 'A structured international procurement capability secures materials and cost certainty in challenging, multi-jurisdictional logistics environments.',
    category: 'Procurement', features: ['Pre-qualified supplier networks', 'International logistics management', 'Vendor performance monitoring & KPIs'],
    imageUrl: '/legacy-assets/13ce2f53ba185c17.jpg', published: true, sortOrder: 3, seoTitle: null, seoDescription: null,
  },
  {
    id: 'construction', slug: 'construction', title: 'Construction', shortDescription: 'Self-delivered civils & structures',
    description: 'Self-delivery with an owned heavy-equipment fleet supports rapid mobilization and progress governed by earned value and live dashboards.',
    category: 'Construction', features: ['Self-delivered civils & structures', 'Owned fleet mobilization', 'EVM progress & KPI dashboard reporting'],
    imageUrl: '/legacy-assets/41439f103cb0dc81.jpg', published: true, sortOrder: 4, seoTitle: null, seoDescription: null,
  },
  {
    id: 'commissioning-and-handover', slug: 'commissioning-and-handover', title: 'Commissioning & Handover', shortDescription: 'Integrated systems testing',
    description: 'Integrated systems are tested end to end so each facility transitions smoothly and safely to its operations team.',
    category: 'Commissioning', features: ['Integrated systems testing', 'Operational readiness & training support', 'Structured handover to operations'],
    imageUrl: '/legacy-assets/326a88a3e7d5b59d.jpg', published: true, sortOrder: 5, seoTitle: null, seoDescription: null,
  },
  {
    id: 'lifecycle-asset-management', slug: 'lifecycle-asset-management', title: 'Lifecycle Asset Management', shortDescription: 'FM-ready BIM asset data',
    description: 'Facilities-management-ready BIM data and lifecycle services keep infrastructure performing beyond handover.',
    category: 'Operations', features: ['FM-ready BIM asset data', 'Asset information handover', 'Lifecycle support services'],
    imageUrl: '/legacy-assets/84aac606aee6edf2.jpg', published: true, sortOrder: 6, seoTitle: null, seoDescription: null,
  },
];

export const fallbackSiteData: SiteData = {
  settings: {
    siteName: 'Global Builders',
    legalName: 'Global Builders',
    description: 'International infrastructure and EPC contractor delivering aviation, marine, transportation and building programmes across the Middle East and Africa.',
    phone: '+971 2 693 6991',
    email: 'info@globalbuilders.ae',
    address: 'Abu Dhabi, United Arab Emirates',
    companyProfileUrl: '/Global-Builders-Company-Profile.pdf',
    logoUrl: null,
    footerLogoUrl: null,
    defaultSeoTitle: 'Global Builders — International Infrastructure & EPC Contractor',
    defaultSeoDescription: 'International infrastructure and EPC contractor headquartered in Abu Dhabi, delivering aviation, marine, transportation and building programmes across the Middle East and Africa.',
    socialImageUrl: '/og.png',
    socialLinks: {},
    navigation: pageSeeds.filter((page) => page.slug !== 'contact').map((page) => ({ label: page.label, href: page.slug === 'index' ? '/' : `/${page.slug}` })),
  },
  pages: pageSeeds.map((page) => ({ ...page, content: { overrides: [] }, published: true })),
  projects: projectSeeds,
  services: serviceSeeds,
};

export const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? '/api';

export function absoluteAssetUrl(url: string | null | undefined): string | undefined {
  if (!url) return undefined;
  if (/^https?:\/\//.test(url)) return url;
  return `${process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'}${url}`;
}
