import extractedRaw from './extractedProducts.json';
import { PRODUCT_CATEGORIES, ALL_PRODUCTS, SOLUTIONS } from './site';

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

export interface ProductSpecTable {
  headers: string[];
  rows: string[][];
}

export interface ProductFAQ {
  q: string;
  a: string;
}

export interface RichProduct {
  pid: string;
  fxCode: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  categoryShort: string;
  pillarNum: string;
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
  specTable: ProductSpecTable;
  summarySpec: string;
  animals: string[];
  drives: ('electric' | 'diesel' | 'pto')[];
  scales: ('small' | 'medium' | 'large')[];
  workflow: { step: string; title: string; desc: string }[];
  faqs: ProductFAQ[];
  relatedSolutionSlug: string;
  relatedSlugs: string[];
  isAuxiliary: boolean;
  heroIsPhoto: boolean;
}

export interface CategoryMeta {
  num: string;
  slug: string;
  name: string;
  shortName: string;
  audience: string;
  description: string;
  seoIntroLead: string;
  seoIntroMore: string;
  heroImage: string;
  relatedSolutionSlug: string;
  isEngineeringPillar?: boolean;
  faqs: ProductFAQ[];
}

export interface LineAuxiliaryModule {
  code: string;
  num: string;
  name: string;
  desc: string;
  slug: string;
  image?: string;
}

export interface RetrofitStage {
  stage: string;
  code: string;
  title: string;
  outcome: string;
  hardware: string;
  cutover: string;
  image: string;
}

export const LINE_AUXILIARIES: LineAuxiliaryModule[] = [
  {
    code: 'FX-DR',
    num: '01',
    name: 'Multi-Layer Belt & Rotary Drying',
    desc: 'Multi-layer stainless mesh-belt dryers for floating aquafeed (moisture ≤ 10%) and rotary drum dryers for wet forage & biomass.',
    slug: 'feed-belt-rotary-dryer',
    image: '/images/solutions/mod3-02-dryer.webp',
  },
  {
    code: 'FX-CL',
    num: '02',
    name: 'Counterflow Pellet Cooling',
    desc: 'Uniform ambient-air cooling drops hot pellets from 85 °C to room +5 °C and ≤ 12.5% moisture to prevent bag mold and breakage.',
    slug: 'counterflow-pellet-cooler',
    image: '/images/cases/case-06-sichuan-cooler.webp',
  },
  {
    code: 'FX-CR',
    num: '03',
    name: 'Pellet Crumbling & Grading Sieve',
    desc: 'Twin-roll crumblers size starter poultry feed to 1–2 mm, paired with rotary grading sieves that return fines cleanly for re-pelleting.',
    slug: 'pellet-crumbler-grading-sieve',
  },
  {
    code: 'FX-SL',
    num: '04',
    name: 'Pre-Cleaning, Silos & Conveyors',
    desc: 'Drum pre-cleaners, permanent magnetic separators, galvanized steel silos, bucket elevators, screw augers and drag conveyors.',
    slug: 'galvanized-feed-silo',
    image: '/images/solutions/mod3-03-silos.webp',
  },
  {
    code: 'FX-DF',
    num: '05',
    name: 'Pulse-Jet & Cyclone Dust Control',
    desc: 'Negative-pressure pulse bag filters and cyclone collectors protect workshop air quality, reduce explosion risk and recover fine meal.',
    slug: 'pulse-jet-dust-collector',
  },
  {
    code: 'FX-BG',
    num: '06',
    name: 'Automatic Bagging & Sewing Unit',
    desc: 'Single- and twin-hopper quantitative scales pack 10–50 kg sacks at ±0.2% accuracy with belt conveyor and automatic stitcher.',
    slug: 'automatic-bagging-scale',
    image: '/images/solutions/mod3-04-bagger.webp',
  },
];

export const RETROFIT_STAGES: RetrofitStage[] = [
  {
    stage: 'Stage L1',
    code: 'FX-SL / FX-DF',
    title: 'Mechanical Link & Dust Control',
    outcome: 'Eliminate manual sack carrying and shed dust without replacing working machines.',
    hardware: 'Enclosed screw augers, bucket elevators, buffer hoppers, cyclone & pulse bag collectors, motor interlocks.',
    cutover: '1–2 day weekend tie-in',
    image: '/images/solutions/sol4-c1-l1.webp',
  },
  {
    stage: 'Stage L2',
    code: 'FX-PL Control',
    title: 'PLC Weighing & Recipe Batching',
    outcome: 'Replace operator guesswork with repeatable weighed recipes, batch logs and shift reports.',
    hardware: 'FX-PL industrial PLC touchscreen desk, multi-bin load-cell scales, TMR ration tracking & recipe memory.',
    cutover: 'Pre-wired factory cabinet',
    image: '/images/solutions/sol4-c2-l2.webp',
  },
  {
    stage: 'Stage L3',
    code: 'Smart Ranch IoT',
    title: 'Digital Silos & Mobile Ranch Monitoring',
    outcome: '24/7 remote visibility over silo inventory, barn climate and production uptime from phone or web.',
    hardware: 'Silo level sensors, temp/RH/NH₃ environmental probes, auto fan/curtain control & English mobile dashboard.',
    cutover: 'Modular cloud / LAN link',
    image: '/images/solutions/sol4-c3-l3.webp',
  },
];

export const RETROFIT_MODULAR_CARDS = [
  { label: 'L1 Mechanical', title: 'Enclosed Convey & Dust', image: '/images/solutions/mod4-01-convey.webp' },
  { label: 'FX-PL · L2 Control', title: 'PLC Batching Desk', image: '/images/solutions/mod4-02-plc.webp' },
  { label: 'L2 TMR Scale', title: 'Load-Cell Ration Logging', image: '/images/solutions/mod4-03-scale.webp' },
  { label: 'L3 IoT & Mobile', title: 'Smart Ranch Dashboard & App', image: '/images/solutions/mod4-04-app.webp' },
];

const CATEGORY_DETAILS: Record<
  string,
  Omit<CategoryMeta, 'num' | 'slug' | 'name' | 'shortName' | 'audience' | 'description' | 'heroImage' | 'relatedSolutionSlug' | 'isEngineeringPillar'>
> = {
  'cattle-sheep-forage-tmr': {
    seoIntroLead:
      'Pillar 01 brings together all 16 Fodderax cattle, dairy, beef and sheep farm machines under one unified workflow — from FX-SU bunker silage unloading, FX-SC/TC/SR/CC forage chopping & rubbing and FX-RB/SB anaerobic baling to FX-TV/TT/TH weighed TMR mixing, FX-FD barn dispensing and FX-WC/BC ranch sawdust bedding.',
    seoIntroMore:
      'Every FX-series machine is built in our Zhengzhou, Henan factory with thickened welded decks, heat-treated alloy blades and dynamically balanced rotors. Choose single-phase or three-phase electric motors (220–415 V, 50/60 Hz), off-grid diesel engines or tractor PTO shafts matched to your local herd scale.',
    faqs: [
      {
        q: 'How do I choose between Stationary Vertical TMR (FX-TV), Trailed PTO TMR (FX-TT) and Horizontal TMR (FX-TH)?',
        a: 'Choose FX-TV Stationary Vertical TMR (5–20 m³) paired with an FX-FD Feed Dispenser when running a central electric feed shed for 100–1,200+ cattle. Choose FX-TT Trailed TMR (5–20 m³) to pull directly behind a 45–180 HP tractor across open feedlot alleys. Choose FX-TH Horizontal TMR (3–16 m³) for lower barn ceiling heights or finer sheep/goat rations.',
      },
      {
        q: 'What is the difference between FX-CC Chaff Cutters and FX-SR Straw Rubbing Shredders?',
        a: 'FX-CC Chaff Cutters slice fresh green grass, Napier grass and silage corn cleanly into 10–50 mm sections while retaining moisture. FX-SR Straw Rubbing Shredders cut and rub hard dry stalks along the fiber into soft silky filaments so cattle and sheep consume 95%+ without sorting out tough stems.',
      },
      {
        q: 'Why add an FX-SU Silage Unloader or FX-RB Baler-Wrapper?',
        a: 'FX-RB seals chopped wet silage inside 2–6 layers of UV stretch film for 12–24 months of outdoor anaerobic storage without building a concrete bunker. For existing bunker pits, FX-SU shaves the pit face razor-flat so oxygen cannot penetrate and spoil silage, cutting dry-matter loss by 8–15%.',
      },
      {
        q: 'Can cattle & sheep farms also produce sawdust bedding on site?',
        a: 'Yes. FX-WC Wood Sawdust Crushers (0.4–10+ t/h) and FX-BC Mobile Branch Shredders convert orchard limbs, pallets and logs into clean absorbent dairy cubicle bedding or biomass pellet feedstock.',
      },
    ],
  },
  'commercial-feed-mills': {
    seoIntroLead:
      'Pillar 02 delivers industrial 1–10 t/h commercial feed mill equipment and complete turnkey production lines: 5 core processing flagships (FX-WD Water-Drop Hammer Mill, FX-MP Twin-Shaft Paddle Mixer, FX-PM Horizontal & FX-PV Vertical Ring-Die Pellet Mills, FX-EX Floating Aquafeed Extruder) plus 10 standalone upstream-to-downstream auxiliary & handling machines (FX-SL63 pre-cleaner, FX-FE uniform feeder, FX-SLC screw/drag conveyor, FX-SLE bucket elevator, FX-SLB galvanized silo, FX-DF pulse dust filter, FX-DR dryer, FX-CL counterflow cooler, FX-CR crumbler & grading sieve, FX-BG bagging scale).',
    seoIntroMore:
      'Whether you manufacture regional poultry and ruminant compound feed, 12–24 hour water-stable floating tilapia/catfish pellets, or high-fiber alfalfa and wood biomass pellets, our Zhengzhou engineers supply CAD plant layouts, steel platform drawings, pre-wired FX-PL control panels and factory load-tested delivery.',
    faqs: [
      {
        q: 'Why use an FX-WD Water-Drop Hammer Mill instead of a standard round grinder on commercial lines?',
        a: 'The secondary teardrop chamber breaks material circulation layers inside the screen, delivering 25–40% higher fine-grinding output per kW with uniform particle curves ideal for 1–15 t/h ring-die pelleting and aquafeed extrusion.',
      },
      {
        q: 'Horizontal Ring-Die (FX-PM) vs. Vertical Ring-Die (FX-PV) vs. Extruder (FX-EX) — which should I specify?',
        a: 'Specify FX-PM (1–12 t/h) with 304 stainless steam conditioning for commercial poultry, cattle, sheep and sinking fish pellets. Specify FX-PV (0.8–5 t/h) for light, bulky high-fiber grass meal, alfalfa, straw or wood sawdust pellets. Specify FX-EX (120–1,000 kg/h) for expanded floating fish feed, shrimp pellets and cooked soybean meal.',
      },
      {
        q: 'Can I buy individual feed-line auxiliaries (feeder, conveyor, elevator, cooler, sieve, bagger) or only turnkey lines?',
        a: 'Both. All 10 auxiliary systems (FX-SL63, FX-FE, FX-SLC, FX-SLE, FX-SLB, FX-DF, FX-DR, FX-CL, FX-CR and FX-BG) can be ordered individually with custom flange transitions to retrofit an existing plant, or supplied as one matched 1–10 t/h turnkey package.',
      },
      {
        q: 'Do you provide layout engineering and commissioning for turnkey plants?',
        a: 'Yes. Send your workshop footprint and ceiling clearance; our engineers prepare 2D/3D layout CAD drawings, electrical lists, factory load-test videos and remote or on-site startup commissioning.',
      },
    ],
  },
  'poultry-self-mix-workshops': {
    seoIntroLead:
      'Pillar 03 focuses on compact 0.3–3 t/h on-farm self-mix feed workshops for layer farms, broiler houses, duck operations and smallholder livestock farms — pairing FX-MS Maize Husker-Shellers, FX-HM Cyclone Hammer Mills, FX-MR 304 Stainless Ribbon Mixers and boiler-free FX-PF Flat-Die Pellet Mills.',
    seoIntroMore:
      'Feed represents 65–70% of poultry production cost. Processing local whole maize, soybean meal and mineral premixes inside a clean 40–80 m² shed eliminates bagged commercial feed markups, guarantees fresh daily rations and scales smoothly up to Pillar 02 ring-die lines as flocks expand.',
    faqs: [
      {
        q: 'Does the FX-PF Flat-Die Pellet Mill require a steam boiler?',
        a: 'No. FX-PF (90–1,100 kg/h) uses natural roller-die friction heat (65–75 °C) to bind moistened farm mash into dense Ø 2.5–10 mm poultry, sheep or rabbit pellets with zero steam boiler investment.',
      },
      {
        q: 'Why is 304 stainless steel important in the FX-MR Horizontal Ribbon Mixer?',
        a: 'Mineral premixes, salt, amino acids and liquid additives corrode ordinary carbon steel over time. A smooth 304 stainless double-helix drum prevents rust contamination, cleans fast between flock recipes and eliminates dead corners.',
      },
      {
        q: 'How does the FX-HM Cyclone Hammer Mill control workshop dust?',
        a: 'FX-HM pairs high-speed grinding (1.5–8.0 mm quick-swap screens) with an integrated pneumatic cyclone collector that discharges clean meal directly into sacks or straight into an FX-MR mixer.',
      },
      {
        q: 'When should a large poultry farm move from FX-PF Flat-Die to Pillar 02 FX-PM Ring-Die pelleting?',
        a: 'For farms up to ~30,000–60,000 birds needing 0.3–1.0 t/h pellets without steam, FX-PF is fast and economical. Above 1–2 t/h continuous broiler pellet production, pairing FX-WD + FX-MP + FX-PM steam ring-die pelleting lowers per-ton wear cost.',
      },
    ],
  },
  'retrofit-smart-upgrade': {
    seoIntroLead:
      'Pillar 04 upgrades existing ranches and feed workshops step by step without discarding working machines — moving cleanly from L1 enclosed mechanical conveying and dust collection, to L2 FX-PL PLC weighing & batching control, to L3 smart silo & mobile ranch monitoring.',
    seoIntroMore:
      'All ductwork transitions, auger brackets and FX-PL touchscreen cabinets are pre-wired and factory-tested in Zhengzhou before shipment, enabling low-downtime weekend installation tailored to your current machines and shed layout.',
    faqs: [
      {
        q: 'Can Fodderax retrofit machines we already bought from another brand?',
        a: 'Yes. Send photos, inlet/outlet heights and motor ratings of your existing grinders, mixers or bins; we fabricate custom transition flanges, screw conveyors and load-cell frames to connect them cleanly.',
      },
      {
        q: 'Will installation halt our daily livestock feeding?',
        a: 'No. Because conveying segments and FX-PL cabinets arrive pre-assembled and pre-wired, tie-in is typically scheduled across a 1–2 day weekend window between feeding shifts.',
      },
      {
        q: 'Can we start with L1 dust control and add L2 PLC batching or L3 smart monitoring later?',
        a: 'Yes. Each stage is modular by design — you can invest in L1 conveying & dust capture first, then add FX-PL weighing scales and L3 mobile telemetry whenever your budget and herd scale justify it.',
      },
    ],
  },
};

function inferDrives(p: (typeof extractedRaw)[number]): ('electric' | 'diesel' | 'pto')[] {
  const joined = [
    p.summarySpec,
    ...p.specs.map((s) => `${s.label} ${s.value} ${s.note}`),
    ...p.specTable.headers,
    ...p.specTable.rows.flat(),
  ]
    .join(' ')
    .toLowerCase();
  const out: ('electric' | 'diesel' | 'pto')[] = [];
  if (
    joined.includes('kw') ||
    joined.includes('elec') ||
    joined.includes('380') ||
    joined.includes('220') ||
    joined.includes('72v') ||
    joined.includes('plc')
  ) {
    out.push('electric');
  }
  if (joined.includes('diesel') || (joined.includes('hp') && !joined.includes('tractor pto'))) {
    out.push('diesel');
  }
  if (joined.includes('pto')) {
    out.push('pto');
  }
  return out.length ? out : ['electric'];
}

function buildWorkflow(p: (typeof extractedRaw)[number]): { step: string; title: string; desc: string }[] {
  const code = p.fxCode;
  if (['FX-TV', 'FX-TT', 'FX-TH'].includes(code)) {
    return [
      { step: '01', title: 'Weighed Ration Loading', desc: 'Load silage, hay bales and concentrates sequentially while digital load cells verify target kg.' },
      { step: '02', title: 'Auger Cutting & Folding', desc: 'Hardened serrated auger knives cut and fold long roughage uniformly without crushing effective fiber.' },
      { step: '03', title: 'Homogeneous TMR Blend', desc: 'Eliminates selective sorting so every cow or sheep receives identical roughage-to-concentrate nutrition.' },
      { step: '04', title: 'Hydraulic Side Discharge', desc: 'Hydraulic gate or inclined conveyor unloads smoothly into barn alleys, feed carts or FX-FD dispensers.' },
    ];
  }
  if (['FX-FD', 'FX-SU'].includes(code)) {
    return [
      { step: '01', title: 'Precision Silage / TMR Intake', desc: 'Milling drum shaves bunker walls flat (FX-SU) or chain-bed hopper receives weighed TMR (FX-FD).' },
      { step: '02', title: 'Controlled Material Transfer', desc: 'Cleated conveyor or fluffing roller breaks clumps smoothly for uniform flow.' },
      { step: '03', title: 'Hydraulic Height & Reach Control', desc: 'Operator adjusts boom height or discharge chute clearance cleanly from the cab or console.' },
      { step: '04', title: 'Fast Low-Waste Delivery', desc: 'Loads straight into TMR mixers or lays even feed ribbons along cattle and sheep bunks.' },
    ];
  }
  if (['FX-RB', 'FX-SB'].includes(code)) {
    return [
      { step: '01', title: 'Forage Hopper Intake', desc: 'Chopped green silage or rubbed dry straw enters smoothly via conveyor hopper into the compression chamber.' },
      { step: '02', title: 'High-Density Compression', desc: 'Rolling chamber or 40–80 t hydraulic ram expels trapped oxygen for tight, uniform bale density.' },
      { step: '03', title: 'Auto Tying / Film Sealing', desc: 'Automated twine tying or 2–6 layer UV stretch film wrapping seals bales rapidly for long storage.' },
      { step: '04', title: 'Clean Bale Ejection', desc: 'Finished bales discharge cleanly for stacking, outdoor fermentation or commercial truck loading.' },
    ];
  }
  if (['FX-WC', 'FX-BC'].includes(code)) {
    return [
      { step: '01', title: 'Dual / Hydraulic Intake', desc: 'Logs, slabs or fresh orchard limbs feed smoothly through angled chutes or toothed hydraulic rollers.' },
      { step: '02', title: 'Chipping & Hammering', desc: 'Alloy slicing knives chip solid wood first, followed by high-speed hammers reducing chips cleanly.' },
      { step: '03', title: 'Screen Aperture Control', desc: 'Swap 2–20 mm perforated screens to switch between fine dairy bedding sawdust, mulch or biomass meal.' },
      { step: '04', title: 'High-Throw Chute Discharge', desc: 'Tall sweeping blower chute loads trailers, bedding bays or cyclone dust bags cleanly.' },
    ];
  }
  if (['FX-PM', 'FX-PV', 'FX-PF', 'FX-EX'].includes(code)) {
    return [
      { step: '01', title: 'Metered Feeding', desc: 'Variable-frequency auger or gravity chute meters blended mash evenly into the conditioning or extrusion zone.' },
      { step: '02', title: 'Conditioning / Thermal Cook', desc: '304 stainless steam conditioning, natural friction heat or PID barrel heating gelatinizes starch cleanly.' },
      { step: '03', title: 'Precision Die Extrusion', desc: 'Hardened alloy ring die, reversible flat die or screw-sleeve forces dense uniform pellets or floating feed.' },
      { step: '04', title: 'Cutting & Cooling Ready', desc: 'Adjustable rotary knives cut exact lengths ready for FX-CL counterflow cooling, drying and bagging.' },
    ];
  }
  if (['FX-MP', 'FX-MR'].includes(code)) {
    return [
      { step: '01', title: 'Accurate Batch Loading', desc: 'Ground maize, soybean meal, minerals and micro-premixes load through top flange or manual bag intake.' },
      { step: '02', title: 'Convection & Helix Blending', desc: 'Counter-rotating twin paddles or 304 stainless double-helix ribbons interleave particles rapidly.' },
      { step: '03', title: 'Commercial-Grade Homogeneity', desc: 'Achieves low CV variation in 45–90 s (FX-MP) or 3–8 min (FX-MR) with zero dead corners.' },
      { step: '04', title: 'Rapid Zero-Carryover Discharge', desc: 'Full-length pneumatic bomb-bay doors or bottom flap gate empty cleanly between different formulas.' },
    ];
  }
  if (code === 'FX-SL63') {
    return [
      { step: '01', title: 'Raw Bulk Grain Intake', desc: 'Unpacked maize, wheat, soybean meal or pellets flow steadily into the enclosed rotating drum cylinder.' },
      { step: '02', title: 'Drum Screening Separation', desc: 'Perforated rotary drum screen passes clean grains while scalping stalks, stones, bag strings and caked lumps.' },
      { step: '03', title: 'Permanent Magnet Capture', desc: 'Rare-earth magnetic cylinder captures nails, wire and ferrous tramp metal before downstream milling.' },
      { step: '04', title: 'Clean Downstream Discharge', desc: 'Protected grain exits straight into bucket elevators or surge bins while coarse trash exits via side chute.' },
    ];
  }
  if (code === 'FX-FE') {
    return [
      { step: '01', title: 'Surge Bin Gravity Intake', desc: 'Bulk grain or blended meal flows from the overhead bin into the anti-bridging intake throat.' },
      { step: '02', title: 'VFD Impeller / Screw Metering', desc: 'Variable-frequency drive adjusts rotor or screw speed continuously to match target amperage.' },
      { step: '03', title: 'Full-Width Flow Spreading', desc: 'Evenly distributes material across the entire hammer-mill rotor or conditioner inlet without surges.' },
      { step: '04', title: 'Integrated Magnetic Guard', desc: 'Built-in tramp-iron trap protects downstream hammers, screens and ring dies from metallic damage.' },
    ];
  }
  if (code === 'FX-SLC') {
    return [
      { step: '01', title: 'Dust-Tight Top Intake', desc: 'Sealed bolted flange inlet receives meal, grain or pellets directly from silos, mixers or elevators.' },
      { step: '02', title: 'Enclosed U-Trough Transfer', desc: 'Thickened steel screw flight or low-breakage scraper chain conveys material smoothly horizontally or on an incline.' },
      { step: '03', title: 'Anti-Carryover Scraping', desc: 'Close-tolerance trough clearance minimizes residual feed left behind between formula changes.' },
      { step: '04', title: 'Multi-Point Gate Discharge', desc: 'Manual or pneumatic slide gates discharge cleanly into batching bins, mixers or surge hoppers.' },
    ];
  }
  if (code === 'FX-SLE') {
    return [
      { step: '01', title: 'Boot Section Intake', desc: 'Gravity inlet feeds grain, meal or cooled pellets gently into reinforced polymer or steel buckets.' },
      { step: '02', title: 'Vertical High-Lift Elevation', desc: 'Tensioned belt and bolted galvanized/painted leg casings lift bulk material 5–30 m vertically.' },
      { step: '03', title: 'Anti-Backstop Protection', desc: 'Head drive includes mechanical backstop and speed/alignment monitoring to prevent choke-ups.' },
      { step: '04', title: 'Centrifugal Head Discharge', desc: 'Cleanly discharges into multi-way distributor chutes feeding silos, bins or processing stages.' },
    ];
  }
  if (code === 'FX-SLB') {
    return [
      { step: '01', title: 'Top Pneumatic / Elevator Fill', desc: 'Bucket elevator or auger loads whole grain or finished pellets through the weather-sealed roof hatch.' },
      { step: '02', title: 'Corrugated Weather Storage', desc: 'Hot-dip galvanized corrugated steel sheets (≥275 g/m²) protect inventory from rain, rodents and moisture.' },
      { step: '03', title: 'Level & Temperature Check', desc: 'Inspection window, ladder cage and optional level sensors keep stock visibility clear.' },
      { step: '04', title: '45°–60° Cone Gravity Unload', desc: 'Steep hopper bottom discharges first-in-first-out cleanly into screw conveyors or bulk trucks.' },
    ];
  }
  if (code === 'FX-DF') {
    return [
      { step: '01', title: 'Negative-Pressure Suction', desc: 'Centrifugal fan draws airborne dust continuously from dumping pits, hammer mills, elevators and baggers.' },
      { step: '02', title: 'Filter Bag Capture', desc: 'Anti-static polyester needle-felt filter bags trap fine feed dust down to <20 mg/m³ clean air.' },
      { step: '03', title: 'Compressed-Air Pulse Cleaning', desc: 'Solenoid timer fires short 0.5–0.7 MPa air pulses row by row so filter resistance stays low.' },
      { step: '04', title: 'Automatic Dust Recovery', desc: 'Rotary airlock returns captured edible meal cleanly back into the process stream with zero waste.' },
    ];
  }
  if (code === 'FX-DR') {
    return [
      { step: '01', title: 'Uniform Feed Spreading', desc: 'Wet extruded aquafeed or moist forage spreads evenly onto the multi-layer stainless mesh belt or drum.' },
      { step: '02', title: 'Recirculated Hot-Air Drying', desc: 'Controlled steam, gas or electric heat circulates evenly across drying tiers without scorching.' },
      { step: '03', title: 'Moisture Equalization', desc: 'Adjustable belt speed and exhaust dampers drive aquafeed moisture down cleanly to ≤10%.' },
      { step: '04', title: 'Low-Breakage Discharge', desc: 'Gently transfers dried crisp pellets straight to coating or FX-CL counterflow cooling.' },
    ];
  }
  if (code === 'FX-CL') {
    return [
      { step: '01', title: 'Airlock Top Distribution', desc: 'Rotary airlock and spreader distribute 75–90 °C hot pellets evenly across the cooling bin without sealing loss.' },
      { step: '02', title: 'Counterflow Ambient Cooling', desc: 'Cool outside air enters from the bottom and rises upward against descending pellets to prevent surface cracking.' },
      { step: '03', title: 'Moisture & Hardness Lock', desc: 'Reduces pellet temperature to ambient +3–5 °C and removes 2.5–3.5% moisture for strong bag stability.' },
      { step: '04', title: 'Level-Triggered Discharge', desc: 'Pneumatic reciprocating grate empties cooled pellets smoothly to the FX-CR crumbler or grading sieve.' },
    ];
  }
  if (code === 'FX-CR') {
    return [
      { step: '01', title: 'Optional Twin-Roll Crumbling', desc: 'Corrugated differential rollers gently crack 3–4 mm cooled pellets into 1–2 mm starter chick crumbles (or bypass directly).' },
      { step: '02', title: 'Gyratory Multi-Deck Screening', desc: 'Planetary rotary motion glides pellets gently across multi-layer stainless wire mesh without crushing edges.' },
      { step: '03', title: 'Three-Way Fraction Split', desc: 'Separates oversized clumps, clean uniform finished pellets, and dusty fines into dedicated chutes.' },
      { step: '04', title: 'Closed-Loop Fines Return', desc: 'Clean pellets move directly to bagging while fine powder recycles smoothly back to the pellet mill.' },
    ];
  }
  if (code === 'FX-BG') {
    return [
      { step: '01', title: 'Dual-Speed Gravity / Belt Feed', desc: 'Fast coarse fill followed by precision trickle dosing achieves ±0.2% weight accuracy at high speed.' },
      { step: '02', title: 'Load-Cell Weight Verification', desc: 'Digital controller verifies 10–50 kg target sack weight and logs cumulative shift totals.' },
      { step: '03', title: 'Pneumatic Clamp & Drop', desc: 'Auto bag clamp secures PP woven or kraft sacks dust-tight during discharge and releases onto belt conveyor.' },
      { step: '04', title: 'Automated Stitching & Palletizing', desc: 'Synchronized belt conveyor feeds the automatic sewing head for clean, retail-ready bagged feed.' },
    ];
  }
  if (['FX-WD', 'FX-HM', 'FX-MS'].includes(code)) {
    return [
      { step: '01', title: 'Regulated Grain Intake', desc: 'Dry cobs or cleaned whole grains feed steadily through regulated gate or magnetic separator.' },
      { step: '02', title: 'Shelling / Impact Grinding', desc: 'Precision threshing pegs or reversible 4-corner hardened hammers process grain with low heat rise.' },
      { step: '03', title: 'Precision Screening', desc: 'Quick-change perforated screens (1.5–8.0 mm) tailor meal fineness for poultry mash, pellets or aquafeed.' },
      { step: '04', title: 'Clean Cyclone Discharge', desc: 'Integrated cyclone collector or negative-pressure pulse filter delivers dust-free meal into bins or bags.' },
    ];
  }
  return [
    { step: '01', title: 'Safe Controlled Feeding', desc: 'Chain conveyor, toothed rollers or rotating tub feed stalks and whole bales steadily while protecting operators.' },
    { step: '02', title: 'Cutting & Rubbing Core', desc: 'Heat-treated alloy blades slice exact lengths or dual-action hammers rub dry stems into soft filaments.' },
    { step: '03', title: 'Gearbox / Screen Control', desc: 'Multi-gear feed box or screen selection matches fiber length to dairy cattle, beef or sheep.' },
    { step: '04', title: 'High-Throw Discharge', desc: 'Impeller chute or belt conveyor discharges cleanly into silage pits, trailers or TMR mixers.' },
  ];
}

function buildProductFaqs(p: (typeof extractedRaw)[number]): ProductFAQ[] {
  const firstModel = p.specTable.rows[0]?.[0] || p.fxCode;
  const lastModel = p.specTable.rows[p.specTable.rows.length - 1]?.[0] || p.fxCode;
  return [
    {
      q: `What is the minimum order quantity (MOQ) for the ${p.title} (${p.fxCode} Series)?`,
      a: `MOQ is 1 unit across all ${p.fxCode} models (${firstModel} to ${lastModel}). We ship single-machine LCL fumigated plywood crates as well as mixed 20GP / 40HQ containers for dealers and complete farms.`,
    },
    {
      q: `Can the ${p.fxCode} Series be customized for my local voltage, diesel engine or tractor PTO?`,
      a: `Yes. Standard electric builds cover 220 V single-phase or 380 / 400 / 415 / 440 V three-phase (50 Hz or 60 Hz). Where indicated in the specification table, standalone diesel engines or tractor PTO shafts are also available.`,
    },
    {
      q: `What raw materials can the ${p.title} process?`,
      a: `${p.materials.replace(/^Materials:\s*/i, 'Engineered for ')} Covering ${p.summarySpec}.`,
    },
    {
      q: `How does Fodderax test and pack the ${p.fxCode} before export shipment?`,
      a: `Every unit completes no-load and loaded factory verification at our Zhengzhou plant. You receive the running test video and serial-numbered inspection sheet before balance payment, followed by anti-rust wrapping and fumigated export crating.`,
    },
    {
      q: `Are replacement wear parts for the ${p.fxCode} kept in stock?`,
      a: `Yes. Every machine carries a 12-month whole-machine warranty (excluding normal wear parts), 48-hour technical response via WhatsApp/video, and year-round factory stock of matched wear parts.`,
    },
  ];
}

export const CATEGORIES: CategoryMeta[] = PRODUCT_CATEGORIES.map((c) => {
  const extra = CATEGORY_DETAILS[c.slug];
  return {
    num: c.num,
    slug: c.slug,
    name: c.name,
    shortName: c.shortName,
    audience: c.audience,
    description: c.description,
    heroImage: c.heroImage,
    relatedSolutionSlug: c.solutionSlug,
    isEngineeringPillar: c.isEngineeringPillar,
    seoIntroLead: extra.seoIntroLead,
    seoIntroMore: extra.seoIntroMore,
    faqs: extra.faqs,
  };
});

const COMPLEMENT_MAP: Record<string, string[]> = {
  'cattle-sheep-forage-tmr': ['vertical-tmr-mixer', 'straw-rubbing-shredder', 'silage-round-baler-wrapper', 'feed-delivery-dispenser'],
  'commercial-feed-mills': ['water-drop-hammer-mill', 'twin-shaft-paddle-mixer', 'ring-die-pellet-mill', 'counterflow-pellet-cooler'],
  'poultry-self-mix-workshops': ['maize-husker-sheller', 'hammer-mill-grinder', 'horizontal-ribbon-mixer', 'flat-die-pellet-mill'],
};

const COMMERCIAL_AUX_HIGHLIGHTS = [
  'uniform-impeller-screw-feeder',
  'counterflow-pellet-cooler',
  'pellet-crumbler-grading-sieve',
  'automatic-bagging-scale',
];

export const RICH_PRODUCTS: RichProduct[] = extractedRaw.map((raw) => {
  const cat = PRODUCT_CATEGORIES.find((c) => c.slug === raw.categorySlug)!;
  const isAuxiliary = Boolean((raw as { isAuxiliary?: boolean }).isAuxiliary);
  const heroIsPhoto = Boolean((raw as { heroIsPhoto?: boolean }).heroIsPhoto);

  let relatedSlugs: string[];
  if (raw.categorySlug === 'commercial-feed-mills') {
    if (!isAuxiliary) {
      const otherCore = extractedRaw
        .filter((x) => x.categorySlug === 'commercial-feed-mills' && !(x as { isAuxiliary?: boolean }).isAuxiliary && x.slug !== raw.slug)
        .slice(0, 2)
        .map((x) => x.slug);
      const auxPick = COMMERCIAL_AUX_HIGHLIGHTS.filter((s) => s !== raw.slug).slice(0, 2);
      relatedSlugs = [...otherCore, ...auxPick];
    } else {
      const auxList = extractedRaw.filter((x) => (x as { isAuxiliary?: boolean }).isAuxiliary);
      const idx = auxList.findIndex((x) => x.slug === raw.slug);
      const neighbors = [auxList[idx - 1], auxList[idx + 1]].filter(Boolean).map((x) => x.slug);
      const corePartners = ['ring-die-pellet-mill', 'water-drop-hammer-mill', 'twin-shaft-paddle-mixer'].filter(
        (s) => !neighbors.includes(s)
      );
      relatedSlugs = [...neighbors, ...corePartners].slice(0, 4);
    }
  } else {
    const sameCatOthers = extractedRaw
      .filter((x) => x.categorySlug === raw.categorySlug && x.slug !== raw.slug)
      .slice(0, 2)
      .map((x) => x.slug);
    const complements = (COMPLEMENT_MAP[raw.categorySlug] || []).filter(
      (s) => s !== raw.slug && !sameCatOthers.includes(s)
    );
    relatedSlugs = [...sameCatOthers, ...complements].slice(0, 4);
  }

  return {
    pid: raw.pid,
    fxCode: raw.fxCode,
    slug: raw.slug,
    categorySlug: raw.categorySlug,
    categoryName: cat.name,
    categoryShort: cat.shortName,
    pillarNum: cat.num,
    series: raw.series,
    title: raw.title,
    stand: raw.stand,
    hero: raw.hero,
    insets: raw.insets,
    input: raw.input,
    output: raw.output,
    materials: raw.materials,
    pills: raw.pills,
    uses: raw.uses,
    features: raw.features,
    specs: raw.specs,
    specTable: raw.specTable,
    summarySpec: raw.summarySpec,
    animals: raw.animals,
    drives: inferDrives(raw),
    scales: raw.scales as ('small' | 'medium' | 'large')[],
    workflow: buildWorkflow(raw),
    faqs: buildProductFaqs(raw),
    relatedSolutionSlug: cat.solutionSlug,
    relatedSlugs,
    isAuxiliary,
    heroIsPhoto,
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
