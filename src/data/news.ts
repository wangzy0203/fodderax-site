export type NewsCategoryKey = 'guides' | 'company' | 'industry';

export interface NewsSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
}

export interface NewsArticle {
  slug: string;
  category: NewsCategoryKey;
  categoryLabel: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  cover: string;
  tags: string[];
  recommendedProductSlug: string;
  relatedProductSlugs: string[];
  sections: NewsSection[];
}

export const NEWS_CATEGORIES: { key: NewsCategoryKey; label: string; desc: string }[] = [
  { key: 'guides', label: 'Buying Guides', desc: 'Practical sizing checklists, machine comparisons and voltage/power advice from Fodderax engineers.' },
  { key: 'company', label: 'Company News', desc: 'Container shipments, new model test runs, factory updates and exhibition announcements.' },
  { key: 'industry', label: 'Industry News', desc: 'Livestock feeding economics, silage preservation methods and modern farm feed trends.' },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'how-to-choose-chaff-cutter-vs-straw-shredder',
    category: 'guides',
    categoryLabel: 'Buying Guides',
    title: 'Chaff Cutter vs. Straw Rubbing Shredder: How to Choose for Cattle & Sheep',
    excerpt: 'Matching wet green pasture vs. hard dry corn stalks, cut length by animal species, and electric, diesel or tractor PTO power before requesting a factory quote.',
    date: '2026-11-20',
    readTime: '6 min read',
    author: 'Fodderax Technical Team',
    cover: '/images/materials/mat-01-shred.jpg',
    tags: ['chaff cutter', 'straw shredder', 'cattle feed', 'buying guide'],
    recommendedProductSlug: 'chaff-cutter',
    relatedProductSlugs: ['chaff-cutter', 'straw-rubbing-shredder', 'vertical-tmr-mixer'],
    sections: [
      {
        id: 'wet-vs-dry',
        heading: '1. Start With Your Feedstock: Fresh Green Grass or Hard Dry Stalks?',
        paragraphs: [
          'The single biggest mistake farms make when ordering forage machinery is buying a plain knife-only chaff cutter for hard, dry corn stalks — or buying a fine pulverizer for juicy green Napier grass.',
          'A standard chaff cutter (such as our 9Z Series) uses sharp alloy blades to slice fresh green stalks cleanly into 10–50 mm pieces without squeezing out moisture. A straw rubbing shredder adds a hammer-tooth rubbing stage that crushes tough dry stalk nodes along the fiber into soft filaments so sheep and cattle eat over 95% without leaving hard stems behind.',
        ],
      },
      {
        id: 'herd-sizing',
        heading: '2. Match Hourly Capacity to Your Herd Size',
        paragraphs: [
          'Size your machine so daily forage preparation finishes in 1–2 hours rather than running a tiny machine all day. Overworking an undersized cutter increases blade wear and labor time.',
        ],
        table: {
          headers: ['Farm Scale', 'Typical Herd', 'Target Capacity', 'Recommended Fodderax Series'],
          rows: [
            ['Small Family Farm', '10–50 cattle / 50–150 sheep', '0.4–1.5 t/h', 'Chaff Cutter (9Z Compact) or Chaff & Grain Combo'],
            ['Medium Commercial Ranch', '50–300 cattle / 150–800 sheep', '1.5–6.0 t/h', 'Straw Rubbing Shredder (9RSZ / 9ZR) or All-in-One'],
            ['Large Dairy / Silage Hub', '300–1,000+ cattle', '6.0–15.0 t/h', 'Disc Chaff Cutter or Trailed Silage Chopper'],
          ],
        },
      },
      {
        id: 'power-options',
        heading: '3. Electric Motor, Diesel Engine or Tractor PTO?',
        paragraphs: [
          'Always verify your site power before confirming an order. Machines below 1.5 t/h can run on 220 V single-phase power; 2–15 t/h machines perform far more reliably on 380–415 V three-phase power (50 Hz or 60 Hz).',
        ],
        bullets: [
          'Electric motor: lowest operating cost and quietest operation inside permanent barns.',
          'Diesel engine: ideal for off-grid grazing sites or regions with frequent power cuts.',
          'Tractor PTO: best for high-capacity trailed choppers working directly in harvest fields.',
        ],
      },
      {
        id: 'wear-parts',
        heading: '4. Check Spare Blade Availability Before Buying',
        paragraphs: [
          'Blades, belts and intake chains are normal wear parts on every forage machine. Always order one spare set of alloy blades inside the initial crate so seasonal harvesting never stops waiting for courier parts.',
        ],
      },
    ],
  },
  {
    slug: 'two-40hq-containers-shipped-central-asia',
    category: 'company',
    categoryLabel: 'Company News',
    title: 'Two 40HQ Containers of Forage & TMR Machines Dispatched to Central Asia',
    excerpt: 'Factory load-test sign-off, anti-rust wrapping, fumigated plywood export cases and matched wear-blade kits loaded for winter silage season.',
    date: '2026-11-16',
    readTime: '3 min read',
    author: 'Fodderax Export Logistics',
    cover: '/images/delivery/del-02-crating.jpg',
    tags: ['delivery', 'central asia', 'TMR mixer', 'export packing'],
    recommendedProductSlug: 'vertical-tmr-mixer',
    relatedProductSlugs: ['straw-rubbing-shredder', 'silage-round-baler-wrapper', 'vertical-tmr-mixer'],
    sections: [
      {
        id: 'order-scope',
        heading: '1. Equipment Scope for Winter Silage & TMR Feeding',
        paragraphs: [
          'This November, Fodderax completed final load testing and container dispatch for two 40HQ containers bound for scale dairy and beef ranches in Central Asia. The shipment combines Straw Rubbing Shredders, Silage Round Baler-Wrappers and stationary Vertical TMR Mixers wired for 380 V / 50 Hz three-phase substations.',
        ],
      },
      {
        id: 'factory-test',
        heading: '2. Per-Unit Running Test & Export Crating',
        paragraphs: [
          'Every machine completed no-load and loaded verification at our test base, with inspection videos and serial-numbered test sheets shared with the buyer prior to crating.',
        ],
        bullets: [
          'Anti-rust protective film applied to all machined shafts, rollers and unpainted stainless surfaces.',
          'Fumigated export plywood crates for control panels, load-cell kits and spare alloy blade packages.',
          'Reinforced steel-wire container bracing inside both 40HQ containers for smooth multimodal transit.',
        ],
      },
    ],
  },
  {
    slug: 'on-farm-poultry-feed-workshop-economics',
    category: 'industry',
    categoryLabel: 'Industry News',
    title: 'Payback Math: Why 15,000+ Bird Poultry Farms Build On-Farm Feed Workshops',
    excerpt: 'Comparing bagged commercial feed costs against a compact 1–3 t/h maize grinding, stainless ribbon mixing and ring-die pelleting workshop.',
    date: '2026-11-08',
    readTime: '5 min read',
    author: 'Fodderax Engineering Team',
    cover: '/images/solutions/mod3-01-pellet.jpg',
    tags: ['poultry feed', 'pellet mill', 'hammer mill', 'feed cost'],
    recommendedProductSlug: 'ring-die-pellet-mill',
    relatedProductSlugs: ['hammer-mill-grinder', 'horizontal-ribbon-mixer', 'ring-die-pellet-mill'],
    sections: [
      {
        id: 'cost-structure',
        heading: '1. Why Feed Cost Drives Poultry Farm Margins',
        paragraphs: [
          'Across Southeast Asia, South Asia and Africa, commercial feed accounts for roughly two-thirds of live broiler and egg production cost. When farms source local maize and soybean meal directly and process fresh mash or pellets on site, they retain distributor margin and avoid stale stored bags.',
        ],
      },
      {
        id: 'workshop-sizing',
        heading: '2. Typical Equipment Configuration by Flock Size',
        paragraphs: [
          'A self-mixing workshop does not need a multi-story factory. Most 15,000–60,000 bird operations run cleanly inside a single-level 50–80 m² shed.',
        ],
        table: {
          headers: ['Flock Size', 'Daily Feed Need', 'Recommended Line', 'Output Form'],
          rows: [
            ['5,000–15,000 layers', '0.6–1.8 t/day', '9FQ Hammer Mill + 500 kg Ribbon Mixer', 'Fresh 3–4 mm mash'],
            ['15,000–60,000 broilers', '1.8–6.5 t/day', 'Hammer Mill + Ribbon/Paddle Mixer + SZLH Pellet Mill', 'Ø 2.5–4.0 mm pellets'],
            ['60,000+ commercial base', '7–20+ t/day', 'Conveyed Grinder + Twin-Shaft Mixer + Pellet Mill + Cooler', 'Continuous cooled pellets'],
          ],
        },
      },
      {
        id: 'uniformity',
        heading: '3. Protecting Flock Uniformity With 304 Stainless Mixing',
        paragraphs: [
          'Mineral premixes and amino acids represent a small percentage by weight but drive egg-shell strength and growth rate. Using a dedicated Horizontal Ribbon Mixer or Twin-Shaft Paddle Mixer ensures consistent nutrition in every feeder tray.',
        ],
      },
    ],
  },
  {
    slug: 'vertical-vs-horizontal-tmr-mixer-guide',
    category: 'guides',
    categoryLabel: 'Buying Guides',
    title: 'Vertical vs. Horizontal TMR Mixer: Selecting the Right Design for Your Barn',
    excerpt: 'Compare fiber preservation, bale handling, ceiling height requirements and maintenance costs between vertical conical and horizontal auger TMR mixers.',
    date: '2026-10-28',
    readTime: '5 min read',
    author: 'Fodderax Technical Team',
    cover: '/images/solutions/sol01-ruminant-hero.jpg',
    tags: ['TMR mixer', 'dairy cattle', 'sheep', 'buying guide'],
    recommendedProductSlug: 'vertical-tmr-mixer',
    relatedProductSlugs: ['vertical-tmr-mixer', 'horizontal-tmr-mixer', 'straw-rubbing-shredder'],
    sections: [
      {
        id: 'vertical-strengths',
        heading: '1. When a Vertical TMR Mixer Wins',
        paragraphs: [
          'Vertical conical TMR mixers use a heavy central vertical auger lined with hardened knives. Because there is only one main vertical drive shaft and minimal contact pinch points, vertical mixers handle long dry hay, wet baled silage and fibrous stalks with low wear and preserve the 2–5 cm fiber length dairy cows need for healthy rumen function.',
        ],
      },
      {
        id: 'horizontal-strengths',
        heading: '2. When a Horizontal TMR Mixer Makes More Sense',
        paragraphs: [
          'Horizontal TMR mixers sit lower to the ground, making them easier to load inside low-ceiling barns or sheep sheds. Their multi-auger horizontal chamber produces a finer, denser blend suited to sheep, goats and pre-chopped feedlot rations.',
        ],
        table: {
          headers: ['Criterion', 'Vertical TMR Mixer (5–20 m³)', 'Horizontal TMR Mixer (3–16 m³)'],
          rows: [
            ['Primary Livestock', 'Dairy & beef cattle (100–1,000+ head)', 'Sheep, goats & smaller cattle sheds'],
            ['Long Hay / Bale Handling', 'Excellent — processes whole or rough bales', 'Best with pre-chopped or rubbed forage'],
            ['Building Height Needed', 'Higher vertical loading clearance', 'Compact low-profile loading height'],
            ['Electronic Weighing', 'Integrated load-cell console', 'Integrated load-cell console'],
          ],
        },
      },
    ],
  },
  {
    slug: 'factory-test-base-iso-quality-control',
    category: 'company',
    categoryLabel: 'Company News',
    title: 'Inside Our Factory Test Base: Why Every Fodderax Machine Ships With a Unit Report',
    excerpt: 'How no-load trials, rotor balance checks and serial component records prevent day-one breakdowns on overseas farms.',
    date: '2026-10-15',
    readTime: '4 min read',
    author: 'Fodderax Quality Team',
    cover: '/images/company/workshop-assembly-hall.jpg',
    tags: ['quality control', 'ISO 9001', 'factory', 'testing'],
    recommendedProductSlug: 'straw-rubbing-shredder',
    relatedProductSlugs: ['chaff-cutter', 'ring-die-pellet-mill', 'hammer-mill-grinder'],
    sections: [
      {
        id: 'why-test',
        heading: '1. Why Remote Farms Cannot Afford Untested Machinery',
        paragraphs: [
          'When a machine travels thousands of kilometers by sea to a ranch in East Africa, Indonesia or Central Asia, a loose bearing housing or unbalanced rotor is not a minor inconvenience — it delays an entire harvest window.',
          'At our Henan campuses, every new design is validated under multi-condition loads at our dedicated test base, and every production machine undergoes individual running inspection before entering the crating bay.',
        ],
      },
      {
        id: 'checklist',
        heading: '2. What Our Pre-Dispatch Checklist Records',
        paragraphs: [
          'Each unit ships with its own archived inspection sheet covering mechanical and electrical verification.',
        ],
        bullets: [
          'Rotor dynamic balance and bearing temperature stability under continuous run.',
          'Motor amperage, voltage/frequency verification (220–415 V, 50/60 Hz) and safety guard alignment.',
          'Blade gap tolerance, screen fitment and hydraulic cylinder pressure test (on balers & TMR doors).',
        ],
      },
    ],
  },
  {
    slug: 'wrapped-round-bale-silage-best-practices',
    category: 'industry',
    categoryLabel: 'Industry News',
    title: 'Anaerobic Round Bale Silage: Moisture, Density & Film Layer Guidelines',
    excerpt: 'Key fermentation parameters that keep wrapped corn and pasture silage fresh for 12–18 months without concrete silage pits.',
    date: '2026-10-04',
    readTime: '4 min read',
    author: 'Fodderax Agronomy Desk',
    cover: '/images/materials/mat-02-bale.jpg',
    tags: ['silage baler', 'forage storage', 'dairy', 'fermentation'],
    recommendedProductSlug: 'silage-round-baler-wrapper',
    relatedProductSlugs: ['silage-round-baler-wrapper', 'automatic-square-baler', 'trailed-silage-chopper'],
    sections: [
      {
        id: 'moisture-target',
        heading: '1. Hit the 60–68% Moisture Window',
        paragraphs: [
          'Good lactic fermentation requires rapid oxygen removal and sufficient soluble sugars. Forage above 75% moisture produces effluent loss and poor fermentation; forage below 50% traps oxygen pockets that cause mold.',
          'Chopping or rubbing stalks to 10–30 mm with a Fodderax Straw Rubbing Shredder or Trailed Silage Chopper immediately before baling allows tight compaction and fast fermentation.',
        ],
      },
      {
        id: 'film-layers',
        heading: '2. Choosing 2, 4 or 6 Stretch-Film Layers',
        paragraphs: [
          'Our Silage Round Baler & Wrapper adjusts automatically between 2 and 6 layers of UV-stabilized stretch film depending on planned storage duration and handling distance.',
        ],
        bullets: [
          '2–3 layers: short-term on-farm feeding within 2–4 months.',
          '4 layers: standard 6–12 month outdoor storage for dairy and beef ranches.',
          '6 layers: long-distance commercial bale transport and 12–18 month dry-season reserves.',
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string) {
  return NEWS_ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByCategory(cat?: NewsCategoryKey) {
  return cat ? NEWS_ARTICLES.filter((a) => a.category === cat) : NEWS_ARTICLES;
}
