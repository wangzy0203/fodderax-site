import { chat, contacts } from './contacts';
import { keyFor, normalize } from './routes';
import extractedRaw from './extractedProducts.json';

export interface ProductLink {
  fxCode: string;
  series: string;
  name: string;
  slug: string;
  spec: string;
  heroImage: string;
  detailImage: string;
  detailLabel: string;
  animals: string[];
  materials: string[];
  scales: string[];
  pitch: string;
  featured?: boolean;
  isAuxiliary?: boolean;
  heroIsPhoto?: boolean;
}

export interface ProductCategory {
  num: string;
  slug: string;
  name: string;
  shortName: string;
  audience: string;
  description: string;
  heroImage: string;
  solutionSlug: string;
  isEngineeringPillar?: boolean;
  products: ProductLink[];
}

export const SITE = {
  brand: 'Fodderax',
  legalName: 'Fodderax Agricultural & Livestock Machinery',
  tagline: 'Fodderax supplies forage and feed processing machinery for farms and feed mills.',
  url: 'https://www.fodderax.com',
  email: contacts.email,
  phoneDisplay: contacts.display,
  phoneHref: contacts.tel,
  whatsappNumber: contacts.number,
  whatsappDisplay: contacts.display,
  address: 'Zhengzhou, Henan, China',
  hours: 'Mon–Sat 8:00–18:00 (GMT+8)',
  feedCover: '/images/brand/feed-mills-cover.webp?v=ca7971c9ba76',
  feedPdf: '/downloads/fodderax-feed-mills-en.pdf',
  cataloguePdf: '/downloads/fodderax-catalogue-2026-en.pdf',
  catalogueCover: '/images/brand/catalogue-cover.webp?v=a1ea3812c214',
  inquiryAction: contacts.action,
  ga4Id: 'G-D2Z69CJNWH',
  clarityId: 'zn6513q2ho',
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61596979657355', aria: 'Fodderax on Facebook (opens in a new tab)' },
    { label: 'YouTube', href: 'https://www.youtube.com/@fodderax', aria: 'Fodderax on YouTube (opens in a new tab)' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@don051220', aria: 'Fodderax on TikTok (opens in a new tab)' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/don-wang-9965a13b6/', aria: 'Don Wang, Fodderax on LinkedIn (opens in a new tab)' },
  ],
  languages: [
    { code: 'en', label: 'English', short: 'EN', href: '/', dir: 'ltr', active: true },
    { code: 'ar', label: 'العربية', short: 'AR', href: '/ar/', dir: 'rtl', active: true },
    { code: 'ru', label: 'Русский', short: 'RU', href: '/ru/', dir: 'ltr', active: true },
    { code: 'id', label: 'Bahasa Indonesia', short: 'ID', href: '/id/', dir: 'ltr', active: true },
    { code: 'vi', label: 'Tiếng Việt', short: 'VI', href: '/vi/', dir: 'ltr', active: true },
  ],
} as const;

function mapProductsForCategory(catSlug: string): ProductLink[] {
  return extractedRaw
    .filter((p) => p.categorySlug === catSlug)
    .map((p) => ({
      fxCode: p.fxCode,
      series: p.series,
      name: p.title,
      slug: p.slug,
      spec: p.summarySpec,
      heroImage: p.hero,
      detailImage: p.insets[0]?.image || p.hero,
      detailLabel: p.insets[0]?.caption || 'Mechanical Detail',
      animals: p.animals,
      materials: p.materialsFilter,
      scales: p.scales,
      pitch: p.pitch,
      featured: Boolean(p.featured),
      isAuxiliary: Boolean((p as { isAuxiliary?: boolean }).isAuxiliary),
      heroIsPhoto: Boolean((p as { heroIsPhoto?: boolean }).heroIsPhoto),
    }));
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    num: '01',
    slug: 'cattle-sheep-forage-tmr',
    name: 'Cattle & Sheep Forage, TMR & Bedding',
    shortName: 'Cattle & Sheep',
    audience: 'Dairy Farms · Beef Feedlots · Sheep & Goat Ranches · Forage Hubs',
    description:
      'Complete closed-loop ranch equipment from silage unloading, forage cutting, straw rubbing and baling to weighed vertical, trailed and horizontal TMR mixing, barn feed dispensing and sawdust bedding.',
    heroImage: '/images/products/p11-tmr-hero.webp',
    solutionSlug: 'ruminant-forage-tmr',
    products: mapProductsForCategory('cattle-sheep-forage-tmr'),
  },
  {
    num: '02',
    slug: 'commercial-feed-mills',
    name: 'Commercial Feed Mill & Pellet Lines (1–10 t/h)',
    shortName: 'Commercial Mills',
    audience: 'Regional Commercial Feed Mills · Aquafeed Plants · Biomass & Grass Pellet Plants',
    description:
      'Select equipment for intake, grinding, mixing, pelleting, extrusion and packing. You can also compare conveyors, valves and other accessories for an existing mill.',
    heroImage: '/images/mill/fx-pm.webp',
    solutionSlug: 'commercial-feed-aqua',
    products: mapProductsForCategory('commercial-feed-mills'),
  },
  {
    num: '03',
    slug: 'poultry-self-mix-workshops',
    name: 'Poultry & On-Farm Self-Mix Workshops (0.3–3 t/h)',
    shortName: 'Poultry Self-Mix',
    audience: 'Layer & Broiler Farms · Duck Farms · On-Farm Concentrate Workshops',
    description:
      'Compact, low-footprint on-farm feed workshops featuring maize shelling, cyclone hammer milling, 304 stainless steel ribbon mixing and boiler-free flat-die pelleting for daily fresh feed production.',
    heroImage: '/images/products/fx-pf-hero.webp',
    solutionSlug: 'on-farm-poultry-feed',
    products: mapProductsForCategory('poultry-self-mix-workshops'),
  },
  {
    num: '04',
    slug: 'retrofit-smart-upgrade',
    name: 'Ranch & Mill Retrofit & Smart Upgrade',
    shortName: 'Retrofit & Smart',
    audience: 'Existing Ranches & Feed Workshops Modernizing Legacy Standalone Machines',
    description:
      'Phased three-stage modernization without scrapping working machines: L1 enclosed conveying & dust capture, L2 FX-PL industrial PLC weighing & batching, and L3 smart silo & mobile ranch monitoring.',
    heroImage: '/images/solutions/mod4-04-app.webp',
    solutionSlug: 'retrofit-smart-upgrade',
    isEngineeringPillar: true,
    products: [],
  },
];

export const MACHINE_CATEGORIES = PRODUCT_CATEGORIES.filter((c) => !c.isEngineeringPillar);

export const SOLUTIONS = [
  {
    num: '01',
    name: 'Cattle & Sheep Forage, TMR & Bedding',
    shortName: 'Cattle & Sheep',
    slug: 'ruminant-forage-tmr',
    audience: 'Dairy Cattle · Beef Feedlots · Sheep & Goat Ranches',
    summary:
      'Closed-loop forage cutting, straw rubbing, anaerobic silage baling, pit unloading, weighed TMR mixing, bunk dispensing and sawdust bedding.',
    image: '/images/solutions/sol01-ruminant-hero.webp',
    beforeImg: '/images/details/p03-raw-straw.webp',
    beforeLabel: 'Raw Dry Corn Stalks',
    afterImg: '/images/materials/mat-01-shred.webp',
    afterLabel: 'Soft 1–5 cm Forage Fiber',
    steps: [
      { step: '01', label: 'Cut & Rub', machine: 'FX-SR Straw Shredder', slug: 'straw-rubbing-shredder' },
      { step: '02', label: 'Bale & Unload', machine: 'FX-RB Baler / FX-SU Unloader', slug: 'silage-round-baler-wrapper' },
      { step: '03', label: 'Weighed TMR', machine: 'FX-TV / FX-TT TMR Mixer', slug: 'vertical-tmr-mixer' },
      { step: '04', label: 'Dispense Ration', machine: 'FX-FD Feed Dispenser', slug: 'feed-delivery-dispenser' },
    ],
  },
  {
    num: '02',
    name: 'Commercial Feed Mill & Pellet Lines',
    shortName: 'Commercial Mills',
    slug: 'commercial-feed-aqua',
    audience: 'Commercial Feed Mills · Floating Aquafeed Plants · Forage Pellet Hubs (1–10 t/h)',
    summary:
      'Industrial 1–10 t/h turnkey lines combining FX-WD teardrop grinding, FX-MP twin-shaft mixing, FX-PM/PV pelleting or FX-EX extrusion, cooling and automated bagging.',
    image: '/images/solutions/sol03-commercial-hero.webp',
    beforeImg: '/images/materials/mat2-03-mash.webp',
    beforeLabel: 'Mixed Raw Mash',
    afterImg: '/images/materials/mat3-04-bagged.webp',
    afterLabel: '25–50 kg Bagged Feed',
    steps: [
      { step: '01', label: 'Fine Grind', machine: 'FX-WD Water-Drop Mill', slug: 'water-drop-hammer-mill' },
      { step: '02', label: 'Fast Batch Mix', machine: 'FX-MP Paddle Mixer', slug: 'twin-shaft-paddle-mixer' },
      { step: '03', label: 'Pellet / Extrude', machine: 'FX-PM Mill / FX-EX Extruder', slug: 'ring-die-pellet-mill' },
      { step: '04', label: 'Cool & Bag', machine: 'FX-CL Cooler & FX-BG Bagger', slug: 'counterflow-pellet-cooler' },
    ],
  },
  {
    num: '03',
    name: 'Poultry & Self-Mix Feed Workshops',
    shortName: 'Poultry Self-Mix',
    slug: 'on-farm-poultry-feed',
    audience: 'Layer Farms · Broiler Houses · On-Farm Concentrate Workshops (0.3–3 t/h)',
    summary:
      'Turn local maize, soybean meal and premix into fresh uniform mash or boiler-free pellets right inside a compact farm shed.',
    image: '/images/solutions/sol02-poultry-hero.webp',
    beforeImg: '/images/materials/mat2-01-maize.webp',
    beforeLabel: 'Local Whole Maize',
    afterImg: '/images/materials/mat2-04-pellets.webp',
    afterLabel: 'Graded Poultry Pellets',
    steps: [
      { step: '01', label: 'Shell Maize', machine: 'FX-MS Husker & Sheller', slug: 'maize-husker-sheller' },
      { step: '02', label: 'Cyclone Grind', machine: 'FX-HM Hammer Mill', slug: 'hammer-mill-grinder' },
      { step: '03', label: '304 SS Mix', machine: 'FX-MR Ribbon Mixer', slug: 'horizontal-ribbon-mixer' },
      { step: '04', label: 'Boiler-Free Pellet', machine: 'FX-PF Flat-Die Mill', slug: 'flat-die-pellet-mill' },
    ],
  },
  {
    num: '04',
    name: 'Ranch & Mill Retrofit & Smart Upgrade',
    shortName: 'Retrofit & Smart',
    slug: 'retrofit-smart-upgrade',
    audience: 'Existing Farms & Feed Workshops Expanding Efficiency Step by Step',
    summary:
      'Upgrade working equipment in 3 budget-friendly phases: L1 enclosed conveying & dust capture, L2 FX-PL PLC weighing & batch logs, L3 smart ranch & silo monitoring.',
    image: '/images/solutions/sol04-smart-hero.webp',
    beforeImg: '/images/details/p01-raw-forage.webp',
    beforeLabel: 'Manual Standalone Feed',
    afterImg: '/images/materials/mat-04-tmr.webp',
    afterLabel: 'PLC-Weighed Uniform Ration',
    steps: [
      { step: 'L1', label: 'Convey & Dedust', machine: 'FX-SLC Augers & FX-DF Filters', slug: 'screw-drag-feed-conveyor' },
      { step: 'L2', label: 'PLC Batching', machine: 'FX-PL Weighing & Control', slug: 'twin-shaft-paddle-mixer' },
      { step: 'L3', label: 'Smart Monitor', machine: 'Silo & Barn Mobile App', slug: 'vertical-tmr-mixer' },
      { step: '04', label: 'Zero-Downtime', machine: 'Pre-Wired Weekend Cutover', slug: 'horizontal-tmr-mixer' },
    ],
  },
] as const;

export const DEDICATED_GUIDES = [
  {
    code: 'P1',
    name: '1–5 t/h Feed Pellet Production Line',
    shortName: '1–5 t/h Pellet Line',
    slug: '1-5-tph-feed-pellet-production-line',
    summary: 'Starter & commercial poultry, cattle, sheep pellet lines (50/60 Hz, 1–2× 40HQ)',
    pillars: ['commercial-feed-aqua', 'on-farm-poultry-feed'],
  },
  {
    code: 'P2',
    name: 'Saudi Arabia Cattle TMR & Feed Plants',
    shortName: 'Saudi Arabia (60Hz)',
    slug: 'cattle-tmr-feed-plant-saudi-arabia',
    summary: '380V/60Hz cattle & sheep TMR mixers, silage balers & SABER support (Jeddah / Dammam)',
    pillars: ['ruminant-forage-tmr', 'commercial-feed-aqua'],
  },
  {
    code: 'P3',
    name: 'Indonesia Poultry & Aquafeed Plants',
    shortName: 'Indonesia Feed Mill',
    slug: 'poultry-aquafeed-mill-indonesia',
    summary: 'Halal poultry pellet lines & floating fish feed extruders (380V/50Hz, Jakarta / Surabaya)',
    pillars: ['commercial-feed-aqua', 'on-farm-poultry-feed'],
  },
  {
    code: 'P4',
    name: 'Alfalfa & High-Fiber Grass Pellet Line',
    shortName: 'Alfalfa Pellet Line',
    slug: 'alfalfa-grass-pellet-line',
    summary: '0.8–5 t/h FX-PV vertical ring-die hay, alfalfa & straw pelletizing without steam boilers',
    pillars: ['ruminant-forage-tmr', 'commercial-feed-aqua'],
  },
  {
    code: 'P5',
    name: 'TMR Feed Mixer Manufacturer (3–20 m³)',
    shortName: 'TMR Mixers (3–20 m³)',
    slug: 'tmr-feed-mixer-manufacturer',
    summary: 'Stationary vertical (FX-TV), trailed PTO (FX-TT) & low-barn horizontal (FX-TH) cattle & sheep TMR lines',
    pillars: ['ruminant-forage-tmr'],
  },
] as const;

export const ALL_PRODUCTS = PRODUCT_CATEGORIES.flatMap((c) =>
  c.products.map((p) => ({
    ...p,
    category: c.name,
    categoryShort: c.shortName,
    categorySlug: c.slug,
    pillarNum: c.num,
    href: `/products/${p.slug}/`,
  }))
);

// Only catalogue data and a fixed, existing English category label may enter a chat URL.
export function whatsappUrl(pathname: string, sharedControl = false) {
  const path = normalize(pathname);
  if (sharedControl && !keyFor(path)) return chat('en');
  const device = ALL_PRODUCTS.find(item => item.href === path);
  if (device) return chat('en', device.fxCode === 'FX-WC' ? device.fxCode + ' · ' + device.name : device.fxCode);
  const line = [...SOLUTIONS, ...DEDICATED_GUIDES].find(item => '/solutions/' + item.slug + '/' === path);
  if (line) return chat('en', line.name);
  if (sharedControl) return chat('en');
  if (path === '/lp/chaff-cutter/') return chat('en', 'FX-CC');
  if (['/','/contact/','/about/','/distributor/','/solutions/','/thank-you/'].includes(path))
    return chat('en', 'Feed & Forage Machinery');
  return chat('en');
}
