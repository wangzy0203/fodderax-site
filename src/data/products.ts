import extractedRaw from './extractedProducts.json';
import { PRODUCT_CATEGORIES, ALL_PRODUCTS, SOLUTIONS, type ProductCategory } from './site';

export interface ProductInset {
  image: string;
  caption: string;
}

export interface ProductIO {
  image: string;
  tag: string;
  sub: string;
}

export interface ProductFeature {
  title: string;
  desc: string;
}

export interface ProductSpecCard {
  label: string;
  value: string;
  note: string;
}

export interface ProductTierRow {
  tier: string;
  suitedFor: string;
  output: string;
  keySpec: string;
  drive: string;
  voltage: string;
}

export interface ProductFAQ {
  q: string;
  a: string;
}

export interface RichProduct {
  pid: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  categoryShort: string;
  series: string;
  title: string;
  stand: string;
  hero: string;
  insets: ProductInset[];
  input: ProductIO;
  output: ProductIO;
  materials: string;
  pills: string[];
  uses: ProductFeature[];
  features: ProductFeature[];
  specs: ProductSpecCard[];
  summarySpec: string;
  animals: string[];
  drives: ('electric' | 'diesel' | 'pto')[];
  scales: ('small' | 'medium' | 'large')[];
  tiers: ProductTierRow[];
  workflow: { step: string; title: string; desc: string }[];
  faqs: ProductFAQ[];
  relatedSolutionSlug: string;
  relatedSlugs: string[];
}

export interface CategoryMeta {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  seoIntroLead: string;
  seoIntroMore: string;
  heroImage: string;
  relatedSolutionSlug: string;
  faqs: ProductFAQ[];
}

const CATEGORY_DETAILS: Record<string, Omit<CategoryMeta, 'slug' | 'name' | 'shortName' | 'description' | 'heroImage'>> = {
  'forage-cutting': {
    seoIntroLead:
      'Fodderax forage cutting and rubbing equipment converts green pasture, Napier grass, whole corn stalks and tough dry crop straw into uniform 10–50 mm sections or soft split filaments ready for daily feeding, silage fermentation and TMR mixing.',
    seoIntroMore:
      'Every unit is built in our Henan factory with thickened welded steel decks, heat-treated alloy cutting blades and dynamically balanced rotors. Choose compact electric models for family pens, diesel engines for off-grid ranches, or tractor PTO units for high-throughput seasonal silage harvests across South Asia, Southeast Asia, Central Asia and Africa.',
    relatedSolutionSlug: 'ruminant-forage-tmr',
    faqs: [
      {
        q: 'What is the difference between a chaff cutter and a straw rubbing shredder?',
        a: 'A chaff cutter slices fresh green grass and stalks cleanly into 10–50 mm lengths to retain moisture for daily feeding or silage pits. A straw rubbing shredder cuts and then rubs hard dry stalks along the fiber into soft silky filaments, eliminating hard stem nodes so cattle and sheep eat 95%+ without sorting.',
      },
      {
        q: 'Which cut length is recommended for cattle versus sheep?',
        a: 'Dairy and beef cattle typically perform best on 20–50 mm effective fiber length to support rumination. Sheep and goats prefer finer 10–25 mm cuts or thoroughly rubbed soft filaments to prevent feed waste.',
      },
      {
        q: 'Can these forage machines run on diesel or tractor PTO where electricity is unstable?',
        a: 'Yes. Most models in our 9Z, 9RSZ/9ZR and silage series can be equipped with single/three-phase electric motors (220–415 V, 50/60 Hz), standalone diesel engines or tractor PTO shafts.',
      },
      {
        q: 'How are blades and wear parts supplied after delivery?',
        a: 'Alloy blades, rubbing hammers, drive belts and intake chains are stocked year-round in our factory warehouse. We recommend ordering one spare blade set with the machine container, and additional parts dispatch rapidly by courier or sea freight.',
      },
    ],
  },
  'baling-silage': {
    seoIntroLead:
      'High-density square balers and round baler-wrappers compress chopped forage and rubbed straw into tight, stackable bales or air-sealed fermented silage packages that stay fresh for 12+ months.',
    seoIntroMore:
      'By pairing a Fodderax straw rubbing shredder or silage chopper with hydraulic square baling or automated film wrapping, dairy farms and commercial forage stations preserve seasonal harvest surpluses, cut storage spoilage and transport roughage cleanly over long distances.',
    relatedSolutionSlug: 'ruminant-forage-tmr',
    faqs: [
      {
        q: 'Should I choose an automatic square baler or a round baler & wrapper?',
        a: 'Choose a round baler & wrapper for wet green corn silage (55–70% moisture) that requires multi-layer anaerobic stretch film for fermentation. Choose a hydraulic square baler for dry rubbed straw, hay or commercial bales where compact rectangular stacking maximizes truck and container payloads.',
      },
      {
        q: 'How long can wrapped silage round bales be stored outdoors?',
        a: 'With 4–6 layers of UV-stabilized stretch film and proper bale density, fermented silage bales maintain nutrition and palatability for 12–18 months outdoors without needing an expensive concrete bunker.',
      },
      {
        q: 'What material moisture is best for silage baling and wrapping?',
        a: 'For lactic fermentation of whole corn stalks or green pasture, target 60–68% moisture and chop/rub to 10–30 mm prior to baling so oxygen is expelled cleanly.',
      },
      {
        q: 'Do you supply spare wrapping film, netting and hydraulic seals?',
        a: 'Yes. Standard twine, silage stretch film rolls, netting and hydraulic seal kits can be loaded directly inside your machine container.',
      },
    ],
  },
  'grain-processing': {
    seoIntroLead:
      'Fodderax maize husker-shellers and 9FQ hammer mill grinders prepare clean, accurately sized corn, wheat, soybean meal and dry crop residues as the raw-material backbone for farm mixing and pelleting.',
    seoIntroMore:
      'Interchangeable perforated steel screens (1.5–8.0 mm) let one grinder switch smoothly from coarse cattle cracked corn to fine layer mash or aqua pre-grinding. Available in electric or diesel drive configurations matched to local voltages.',
    relatedSolutionSlug: 'on-farm-poultry-feed',
    faqs: [
      {
        q: 'How do I select the right screen mesh size on a hammer mill?',
        a: 'Use 1.5–2.5 mm screens for broiler/starter mash and pelleting pre-grind, 3.0–5.0 mm for laying hens and sheep concentrate, and 6.0–8.0 mm for coarse ruminant grain cracking.',
      },
      {
        q: 'Does the maize husker & sheller handle wet or high-moisture corn cobs?',
        a: 'It handles sun-dried and semi-dry corn cobs efficiently; optimal kernel cleanliness with minimal breakage is achieved when cob moisture is below 20%.',
      },
      {
        q: 'Can the hammer mill connect directly to a cyclone collector and feed mixer?',
        a: 'Yes. Our 9FQ hammer mills include pneumatic cyclone discharge options that pipe ground meal cleanly into a horizontal ribbon or paddle mixer with minimal workshop dust.',
      },
      {
        q: 'How long do hardened hammer blades last?',
        a: 'Our heat-treated hammers are reversible across four working corners, extending working life significantly; replacement hammer sets and screens are always in stock.',
      },
    ],
  },
  'feed-mixing-tmr': {
    seoIntroLead:
      'Achieve consistent nutrition in every bite — from 304 stainless horizontal ribbon and twin-shaft paddle batch mixers for poultry and commercial feed mills to weighed vertical and horizontal TMR mixers for cattle and sheep ranches.',
    seoIntroMore:
      'Uniform mixing prevents vitamin/premix segregation in poultry flocks and eliminates roughage-concentrate sorting in dairy herds. Optional electronic load-cell weighing systems let operators track every ration batch accurately.',
    relatedSolutionSlug: 'ruminant-forage-tmr',
    faqs: [
      {
        q: 'What is the difference between a ribbon mixer, a paddle mixer and a TMR mixer?',
        a: 'Horizontal ribbon and twin-shaft paddle mixers are built for dry grain mash, concentrates and premixes (poultry, commercial feed). Vertical and horizontal TMR mixers use heavy cutting augers designed specifically to blend bulky wet silage, hay and grain together for cattle and sheep.',
      },
      {
        q: 'Vertical TMR vs. Horizontal TMR — which suits my ranch?',
        a: 'Vertical TMR mixers handle long hay, round bales and fibrous roughage gently with low maintenance and are ideal for dairy and beef cattle (5–20 m³). Horizontal TMR mixers have a lower loading profile and produce finer mixes well-suited to sheep, goats and smaller barns (3–16 m³).',
      },
      {
        q: 'Are 304 stainless steel contact chambers available?',
        a: 'Yes. Our horizontal ribbon and paddle mixers offer full 304 stainless steel drums for corrosive premixes, mineral supplements and high-hygiene feed standards.',
      },
      {
        q: 'Can electronic weighing scales be installed on TMR mixers?',
        a: 'Yes. Load-cell weighing frames with digital displays and programmable ration alerts are available on both vertical and horizontal TMR models.',
      },
    ],
  },
  'feed-pelleting': {
    seoIntroLead:
      'Horizontal ring-die pellet mills with 304 stainless steel steam conditioners for poultry, livestock and aqua feed, alongside vertical gravity-fed ring-die mills built for fibrous straw, alfalfa and wood biomass.',
    seoIntroMore:
      'Pelletized feed reduces feed waste by 10–15%, eliminates ingredient sorting, improves digestibility through conditioning gelatinization and simplifies bagged storage and transport. Ring dies are available in Ø 2.0–8.0 mm diameters.',
    relatedSolutionSlug: 'commercial-feed-aqua',
    faqs: [
      {
        q: 'Horizontal ring-die vs. vertical ring-die pellet mill — which do I need?',
        a: 'Choose a horizontal ring-die mill (SZLH series) with a stainless conditioner for grain-based poultry, cattle, sheep and sinking aqua feed. Choose a vertical ring-die mill for light, low-density fibrous feedstocks like dry straw, grass meal, alfalfa or wood sawdust biomass.',
      },
      {
        q: 'What pellet diameters can one machine produce?',
        a: 'By swapping the ring die, a single mill can produce Ø 2–3 mm chick/fish pellets, Ø 3.5–4.5 mm layer/broiler pellets, or Ø 6–8 mm cattle, sheep and biomass pellets.',
      },
      {
        q: 'Do I need a steam boiler for a ring-die pellet mill?',
        a: 'For commercial poultry and livestock feed above 1 t/h, steam conditioning improves starch gelatinization, pellet durability and die life. Smaller farm models can also run dry-conditioned formulas with adjusted moisture.',
      },
      {
        q: 'Can Fodderax supply the complete line including cooler, crumbler and bagger?',
        a: 'Yes. We engineer and ship complete matched pelleting lines including grinder, mixer, pellet mill, counterflow cooler, pellet crumbler, rotary screener and quantitative bagging scale.',
      },
    ],
  },
  'wood-biomass': {
    seoIntroLead:
      'Heavy-duty sawdust crushers, 1300-series timber crushers and mobile diesel/electric branch shredders that convert orchard prunings, pallets, logs and forestry waste into valuable sawdust, farm bedding, mulch or biomass fuel.',
    seoIntroMore:
      'Combining sharp slicing knives with high-speed pulverizing hammers on reinforced steel frames, our wood and biomass crushers deliver consistent particle sizing from 2 mm fine sawdust to 20 mm wood chips.',
    relatedSolutionSlug: 'commercial-feed-aqua',
    faqs: [
      {
        q: 'What diameter logs and branches can each crusher handle?',
        a: 'Our 420-series sawdust crusher handles branches and logs up to 120 mm, the mobile SH6130 branch shredder takes up to 150 mm, and our heavy-duty 1300 timber crusher processes thick timber, slabs and pallets up to 300 mm.',
      },
      {
        q: 'Can the output sawdust be used directly for livestock bedding or biomass pellets?',
        a: 'Yes. By choosing the screen aperture (2–12 mm), you can produce clean absorbent bedding for cattle/poultry houses, mushroom substrate, or fine sawdust ready for our vertical ring-die biomass pellet mill.',
      },
      {
        q: 'Are mobile diesel versions available for orchard and forestry sites?',
        a: 'Yes. The SH6130 mobile branch shredder and select sawdust models are available with heavy pneumatic tow wheels and standalone diesel engines for off-grid field work.',
      },
      {
        q: 'How easily can cutting blades be sharpened or replaced?',
        a: 'All models feature hinged access housings so alloy slicing blades and screens can be inspected, sharpened or swapped quickly using standard workshop tools.',
      },
    ],
  },
};

const WORKFLOW_BY_CAT: Record<string, { step: string; title: string; desc: string }[]> = {
  'forage-cutting': [
    { step: '01', title: 'Controlled Feeding', desc: 'Conveyor chain or intake rollers draw whole stalks or bales steadily while keeping operator hands clear.' },
    { step: '02', title: 'Cutting / Rubbing Core', desc: 'Heat-treated alloy blades slice exact lengths, or hammer-teeth split hard stems into soft filaments.' },
    { step: '03', title: 'Length & Screen Sizing', desc: 'Multi-gear gearbox or interchangeable screens match fiber length to dairy cattle, beef or sheep.' },
    { step: '04', title: 'High-Throw Discharge', desc: 'Impeller chute or belt conveyor discharges cleanly into silage pits, trailers or TMR loaders.' },
  ],
  'baling-silage': [
    { step: '01', title: 'Forage Feeding', desc: 'Chopped or rubbed wet silage and dry straw feed smoothly via conveyor hopper into the chamber.' },
    { step: '02', title: 'High-Density Compression', desc: 'Hydraulic ram or rolling chamber expels trapped air to achieve tight, uniform bale density.' },
    { step: '03', title: 'Automatic Tying / Wrapping', desc: 'Automated twine tying or 2–6 layer stretch film wrapping seals bales rapidly for transport or fermentation.' },
    { step: '04', title: 'Clean Bale Ejection', desc: 'Finished bales discharge cleanly for stacking, outdoor storage or long-distance commercial delivery.' },
  ],
  'grain-processing': [
    { step: '01', title: 'Hopper Intake', desc: 'Whole corn cobs or dry grains enter via regulated feed gate to keep motor amperage steady.' },
    { step: '02', title: 'Shelling / Impact Grinding', desc: 'Rotating peeling rollers or hardened serrated hammers process raw grain rapidly without overheating.' },
    { step: '03', title: 'Precision Screening', desc: 'Swap 1.5–8.0 mm perforated steel screens to achieve exact particle size for mash or pelleting.' },
    { step: '04', title: 'Dust-Controlled Discharge', desc: 'Gravity chute or cyclone air collector delivers clean meal directly to bags or batch mixers.' },
  ],
  'feed-mixing-tmr': [
    { step: '01', title: 'Accurate Batch Loading', desc: 'Load roughage, silage, ground grain and premixes in sequence; optional load cells verify weights.' },
    { step: '02', title: 'Convection & Auger Blending', desc: 'Dual ribbons, twin paddles or heavy vertical/horizontal augers fold ingredients uniformly.' },
    { step: '03', title: 'Fast Homogenization', desc: 'Achieves low CV variation without crushing effective cattle fiber or segregating fine minerals.' },
    { step: '04', title: 'Rapid Clean Discharge', desc: 'Bomb-bay door or hydraulic side chute empties the chamber cleanly into feeders or conveyors.' },
  ],
  'feed-pelleting': [
    { step: '01', title: 'Controlled Screw Feeding', desc: 'Frequency-controlled feeder meters mash or fibrous meal evenly into the conditioning chamber.' },
    { step: '02', title: 'Conditioning (304 SS)', desc: 'Steam or moisture conditioning softens mash and gelatinizes starch for durable, low-fines pellets.' },
    { step: '03', title: 'Ring-Die Extrusion', desc: 'Hardened press rollers force material through precision alloy ring-die holes (Ø 2–8 mm).' },
    { step: '04', title: 'Cutting & Cooling Prep', desc: 'Adjustable knives cut uniform pellet lengths ready for cooling, screening and bagging.' },
  ],
  'wood-biomass': [
    { step: '01', title: 'Chute / Hydraulic Intake', desc: 'Branches, logs or timber slabs enter safely through angled feed chutes or hydraulic intake rollers.' },
    { step: '02', title: 'Chipping & Pulverizing', desc: 'Alloy slicing knives chip solid wood first, then high-speed hammers reduce chips to target size.' },
    { step: '03', title: 'Screen Aperture Control', desc: 'Interchangeable bottom screens control final sawdust or wood-chip granularity (2–20 mm).' },
    { step: '04', title: 'Cyclone / Chute Discharge', desc: 'High-throw blower chute or cyclone collector piles clean chips/sawdust directly into trailers or bags.' },
  ],
};

function inferDrives(specs: ProductSpecCard[]): ('electric' | 'diesel' | 'pto')[] {
  const joined = specs.map((s) => `${s.label} ${s.value} ${s.note}`).join(' ').toLowerCase();
  const out: ('electric' | 'diesel' | 'pto')[] = [];
  if (joined.includes('elec') || joined.includes('v') || joined.includes('hydraulic') || joined.includes('stationary') || joined.includes('steam') || joined.includes('vertical')) {
    out.push('electric');
  }
  if (joined.includes('diesel')) out.push('diesel');
  if (joined.includes('pto')) out.push('pto');
  return out.length ? out : ['electric'];
}

function buildTiers(p: (typeof extractedRaw)[number]): ProductTierRow[] {
  const outputSpec = p.specs[0]?.value || 'Custom';
  const keySpec = p.specs[1]?.value || 'Standard';
  const driveSpec = p.specs[2]?.value || 'Electric';
  const voltSpec = p.specs[3]?.value || '380–415V';

  return [
    {
      tier: `${p.series.split(' ')[0]} · Compact`,
      suitedFor: 'Small family farms / entry operations',
      output: `Entry range (${outputSpec})`,
      keySpec,
      drive: driveSpec,
      voltage: voltSpec,
    },
    {
      tier: `${p.series.split(' ')[0]} · Standard`,
      suitedFor: 'Medium commercial ranches & feed workshops',
      output: `Mid range (${outputSpec})`,
      keySpec,
      drive: driveSpec,
      voltage: voltSpec,
    },
    {
      tier: `${p.series.split(' ')[0]} · Heavy-Duty`,
      suitedFor: 'Large ranches, contractors & continuous lines',
      output: `Top range (${outputSpec})`,
      keySpec,
      drive: driveSpec,
      voltage: voltSpec,
    },
  ];
}

function buildProductFaqs(title: string, specs: ProductSpecCard[], materials: string): ProductFAQ[] {
  const outRange = specs[0]?.value || 'multiple capacities';
  const volt = specs[3]?.value || '220–415V';
  return [
    {
      q: `What is the minimum order quantity (MOQ) for the ${title}?`,
      a: `MOQ is 1 unit. We support both single-machine farm orders (LCL plywood crate) and mixed 20GP / 40HQ container loads for regional dealers and complete farm lines.`,
    },
    {
      q: `Can the ${title} be configured for my local voltage or diesel/PTO power?`,
      a: `Yes. Standard electrical builds cover ${volt} at 50 Hz or 60 Hz (single or three-phase depending on capacity). Where specified, diesel engine or tractor PTO drive builds are also available.`,
    },
    {
      q: `What raw materials can the ${title} process and what output range is available?`,
      a: `It is engineered for ${materials || 'forage and feed feedstocks'}, covering ${outRange} across compact to heavy-duty configurations.`,
    },
    {
      q: `How is the ${title} tested and packed for international shipping?`,
      a: `Every unit undergoes no-load and loaded factory running tests before dispatch. We send your test-run video and unit inspection report, wrap the machine in anti-rust film and pack it in a fumigated export plywood crate or reinforced 20GP/40HQ container.`,
    },
    {
      q: `What warranty and spare-parts support do you provide?`,
      a: `Every machine carries a 12-month quality warranty (excluding normal wear parts), 48-hour technical response via WhatsApp/video call, and year-round stocked wear parts.`,
    },
  ];
}

export const CATEGORIES: CategoryMeta[] = PRODUCT_CATEGORIES.map((c) => {
  const extra = CATEGORY_DETAILS[c.slug];
  return {
    slug: c.slug,
    name: c.name,
    shortName: c.shortName,
    description: c.description,
    heroImage: c.heroImage,
    seoIntroLead: extra.seoIntroLead,
    seoIntroMore: extra.seoIntroMore,
    relatedSolutionSlug: extra.relatedSolutionSlug,
    faqs: extra.faqs,
  };
});

// Build rich product catalog
const COMPLEMENT_MAP: Record<string, string[]> = {
  'forage-cutting': ['silage-round-baler-wrapper', 'vertical-tmr-mixer'],
  'baling-silage': ['straw-rubbing-shredder', 'vertical-tmr-mixer'],
  'grain-processing': ['horizontal-ribbon-mixer', 'ring-die-pellet-mill'],
  'feed-mixing-tmr': ['straw-rubbing-shredder', 'hammer-mill-grinder'],
  'feed-pelleting': ['hammer-mill-grinder', 'twin-shaft-paddle-mixer'],
  'wood-biomass': ['vertical-ring-die-pellet-mill', 'hammer-mill-grinder'],
};

export const RICH_PRODUCTS: RichProduct[] = extractedRaw.map((raw) => {
  const siteProd = ALL_PRODUCTS.find((x) => x.slug === raw.slug);
  const cat = PRODUCT_CATEGORIES.find((c) => c.slug === raw.categorySlug)!;
  const catMeta = CATEGORY_DETAILS[raw.categorySlug];
  const sameCatOthers = extractedRaw
    .filter((x) => x.categorySlug === raw.categorySlug && x.slug !== raw.slug)
    .slice(0, 2)
    .map((x) => x.slug);
  const complements = (COMPLEMENT_MAP[raw.categorySlug] || []).filter((s) => s !== raw.slug && !sameCatOthers.includes(s));
  const relatedSlugs = [...sameCatOthers, ...complements].slice(0, 4);

  return {
    pid: raw.pid,
    slug: raw.slug,
    categorySlug: raw.categorySlug,
    categoryName: cat.name,
    categoryShort: cat.shortName,
    series: raw.series,
    title: raw.title,
    stand: raw.stand,
    hero: raw.hero,
    insets: raw.insets,
    input: raw.input!,
    output: raw.output!,
    materials: raw.materials,
    pills: raw.pills,
    uses: raw.uses,
    features: raw.features,
    specs: raw.specs,
    summarySpec: siteProd?.spec || raw.specs.slice(0, 3).map((s) => s.value).join(' · '),
    animals: siteProd?.animals || ['cattle'],
    drives: inferDrives(raw.specs),
    scales: siteProd?.scales || ['medium'],
    tiers: buildTiers(raw),
    workflow: WORKFLOW_BY_CAT[raw.categorySlug] || WORKFLOW_BY_CAT['forage-cutting'],
    faqs: buildProductFaqs(raw.title, raw.specs, raw.materials),
    relatedSolutionSlug: catMeta.relatedSolutionSlug,
    relatedSlugs,
  };
});

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getProductBySlug(slug: string): RichProduct | undefined {
  return RICH_PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): RichProduct[] {
  return RICH_PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getSolutionBySlug(slug: string) {
  return SOLUTIONS.find((s) => s.slug === slug) || SOLUTIONS[0];
}
