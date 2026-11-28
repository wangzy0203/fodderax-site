export interface SolutionChallenge {
  challenge: string;
  approach: string;
}

export interface SolutionStep {
  step: string;
  label: string;
  outputForm: string;
  machine: string;
  slug: string;
  matImage: string;
}

export interface SolutionScaleRow {
  scale: string;
  herdOrTarget: string;
  dailyOutput: string;
  equipmentSet: string;
  powerNote: string;
}

export interface RichSolution {
  num: string;
  slug: string;
  name: string;
  shortName: string;
  audience: string;
  tags: string[];
  heroImage: string;
  summary: string;
  detailIntro: string;
  challenges: SolutionChallenge[];
  steps: SolutionStep[];
  scales: SolutionScaleRow[];
  equipmentSlugs: string[];
  caseSlugs: string[];
  faqs: { q: string; a: string }[];
}

export interface ProjectCase {
  slug: string;
  country: string;
  regionKey: 'central-asia' | 'south-asia' | 'se-asia' | 'africa-me';
  regionName: string;
  customerType: string;
  solutionSlug: string;
  solutionName: string;
  title: string;
  delivered: string;
  capacity: string;
  power: string;
  heroImage: string;
  gallery: string[];
  summary: string;
  challenge: string;
  solution: string;
  equipment: { name: string; slug: string; qty: string }[];
  outcomes: { metric: string; label: string }[];
  timeline: { stage: string; caption: string; img: string }[];
}

export const RICH_SOLUTIONS: RichSolution[] = [
  {
    num: '01',
    slug: 'ruminant-forage-tmr',
    name: 'Ruminant Forage & TMR',
    shortName: 'Ruminant & TMR',
    audience: 'Dairy Farms · Beef Feedlots · Scale Sheep & Goat Ranches',
    tags: ['Dairy Cattle', 'Beef Feedlots', 'Sheep & Goats'],
    heroImage: '/images/solutions/sol01-ruminant-hero.jpg',
    summary:
      'Continuous roughage cutting, straw rubbing, anaerobic silage baling and weighed TMR rations for cattle and sheep farms.',
    detailIntro:
      'Built for year-round roughage security and consistent milk yield or weight gain. Dairy and beef cattle need 2–5 cm effective fiber length blended gently in vertical TMR mixers; sheep and goats perform best on 1–2 cm soft rubbed filaments that eliminate selective sorting.',
    challenges: [
      {
        challenge: 'Dry-season forage shortages and high purchased hay costs',
        approach: 'Chop and rub abundant local corn stalks or pasture grass at peak harvest, then bale and wrap into 12-month anaerobic silage.',
      },
      {
        challenge: 'Cattle and sheep reject hard dry stems, wasting 25–35% of straw',
        approach: 'Dual-action rubbing rotors crush hard nodes into soft silky fiber so livestock consume 95%+ of crop residue.',
      },
      {
        challenge: 'Manual feeding is slow and uneven across herd pens',
        approach: 'Stationary vertical or horizontal TMR mixers with load-cell scales deliver consistent roughage-to-concentrate ratios every batch.',
      },
    ],
    steps: [
      { step: '01', label: 'Cut & Rub', outputForm: '1–5 cm soft filaments', machine: 'Straw Rubbing Shredder', slug: 'straw-rubbing-shredder', matImage: '/images/materials/mat-01-shred.jpg' },
      { step: '02', label: 'Bale & Silage', outputForm: 'Air-sealed fermented bales', machine: 'Silage Round Baler & Wrapper', slug: 'silage-round-baler-wrapper', matImage: '/images/materials/mat-02-bale.jpg' },
      { step: '03', label: 'Grind Grain', outputForm: 'Uniform maize concentrate', machine: 'Hammer Mill Grinder', slug: 'hammer-mill-grinder', matImage: '/images/materials/mat-03-grain.jpg' },
      { step: '04', label: 'TMR Mixing', outputForm: 'Weighed total mixed ration', machine: 'Vertical TMR Mixer', slug: 'vertical-tmr-mixer', matImage: '/images/materials/mat-04-tmr.jpg' },
    ],
    scales: [
      { scale: 'Small Farm', herdOrTarget: '50–200 cattle / 200–500 sheep', dailyOutput: '2–5 t/day', equipmentSet: '9Z Chaff Cutter + 9FQ Grinder + 3–5 m³ Horizontal TMR', powerNote: '220–380 V or Diesel' },
      { scale: 'Medium Ranch', herdOrTarget: '200–1,000 cattle / 500–2,000 sheep', dailyOutput: '8–25 t/day', equipmentSet: 'Straw Rubbing Shredder + Round Baler-Wrapper + 8–12 m³ Vertical TMR', powerNote: '380–415 V 3-Phase' },
      { scale: 'Large Scale', herdOrTarget: '1,000+ head dairy / beef', dailyOutput: '30+ t/day', equipmentSet: 'Trailed Silage Chopper / Disc Cutter + Automatic Baler + 16–20 m³ Vertical TMR', powerNote: '380–415 V / Tractor PTO' },
    ],
    equipmentSlugs: ['straw-rubbing-shredder', 'silage-round-baler-wrapper', 'hammer-mill-grinder', 'vertical-tmr-mixer'],
    caseSlugs: ['kazakhstan-dairy-tmr', 'south-africa-silage-baling', 'uzbekistan-beef-forage'],
    faqs: [
      { q: 'How many cattle can a single vertical TMR mixer serve per day?', a: 'A 5–8 m³ mixer serves roughly 100–300 dairy cows across two daily feedings, while 12–20 m³ models support 400–1,000+ head depending on ration moisture and feeding frequency.' },
      { q: 'Can we start with a chaff cutter or shredder and add baling and TMR later?', a: 'Yes. Every machine in this solution operates independently, so you can start with daily forage prep and add baling or a weighed TMR mixer as your herd expands.' },
      { q: 'How do you handle farms without stable three-phase electricity?', a: 'Chaff cutters, straw shredders, hammer mills and trailed choppers are available with standalone diesel engines or tractor PTO shafts.' },
    ],
  },
  {
    num: '02',
    slug: 'on-farm-poultry-feed',
    name: 'On-farm Poultry Feed',
    shortName: 'Poultry Feed',
    audience: 'Layer Farms · Broiler Houses · Duck & Mixed Poultry Operations',
    tags: ['Layers', 'Broilers', 'Self-Mixing Workshop'],
    heroImage: '/images/solutions/sol02-poultry-hero.jpg',
    summary:
      'Convert local maize, soybean meal and premix into fresh mash or graded pellets right inside your poultry farm.',
    detailIntro:
      'Feed accounts for 65–70% of poultry production cost. By building a compact on-farm feed workshop with Fodderax shelling, grinding, 304 stainless mixing and ring-die pelleting, farms cut reliance on bagged commercial feed while controlling freshness and formula accuracy.',
    challenges: [
      {
        challenge: 'Rising prices and fluctuating quality of purchased bagged poultry feed',
        approach: 'Source local maize and soybean meal directly and blend your own formulas on site for immediate per-ton savings.',
      },
      {
        challenge: 'Uneven vitamin and mineral distribution hurts laying rate and uniformity',
        approach: 'Horizontal ribbon or twin-shaft paddle mixers achieve low-CV uniformity in 60–180 seconds per batch.',
      },
      {
        challenge: 'Birds pick out coarse corn pieces from mash, leaving fine nutrients behind',
        approach: 'Ring-die pelleting locks every nutrient into dense Ø 2–4 mm pellets (with optional chick crumbler) so every bird eats a balanced diet.',
      },
    ],
    steps: [
      { step: '01', label: 'Maize Shelling', outputForm: 'Clean whole corn kernels', machine: 'Maize Husker & Sheller', slug: 'maize-husker-sheller', matImage: '/images/materials/mat2-01-maize.jpg' },
      { step: '02', label: 'Fine Grinding', outputForm: '1.5–4.0 mm uniform meal', machine: 'Hammer Mill Grinder', slug: 'hammer-mill-grinder', matImage: '/images/materials/mat-03-grain.jpg' },
      { step: '03', label: 'Batch Mixing', outputForm: 'Homogeneous mash + premix', machine: 'Horizontal Ribbon Mixer', slug: 'horizontal-ribbon-mixer', matImage: '/images/materials/mat2-03-mash.jpg' },
      { step: '04', label: 'Pelleting', outputForm: 'Ø 2–4 mm graded pellets', machine: 'Ring-Die Pellet Mill', slug: 'ring-die-pellet-mill', matImage: '/images/materials/mat2-04-pellets.jpg' },
    ],
    scales: [
      { scale: 'Small Workshop', herdOrTarget: '5,000–15,000 birds', dailyOutput: '0.5–1.0 t/h mash', equipmentSet: '9FQ Hammer Mill + 250–500 kg Ribbon Mixer', powerNote: '220–380 V 50/60 Hz' },
      { scale: 'Medium Farm Mill', herdOrTarget: '15,000–60,000 birds', dailyOutput: '1.0–3.0 t/h mash / pellets', equipmentSet: 'Maize Sheller + Hammer Mill + 1,000 kg Ribbon/Paddle Mixer + Ring-Die Pellet Mill', powerNote: '380–415 V 3-Phase' },
      { scale: 'Large Poultry Base', herdOrTarget: '60,000–200,000+ birds', dailyOutput: '3.0–5.0 t/h pellets', equipmentSet: 'Conveyed Grinder + Twin-Shaft Paddle Mixer + SZLH Pellet Mill + Cooler & Crumbler', powerNote: '380–415 V + Steam Boiler' },
    ],
    equipmentSlugs: ['maize-husker-sheller', 'hammer-mill-grinder', 'horizontal-ribbon-mixer', 'ring-die-pellet-mill'],
    caseSlugs: ['indonesia-poultry-feed-mill', 'vietnam-commercial-pellet-line'],
    faqs: [
      { q: 'Do layer farms need pellets or is mash feed sufficient?', a: 'Most layer farms run efficiently on uniform 3–4 mm mash using a Hammer Mill + Horizontal Ribbon Mixer. Broiler farms benefit strongly from adding a Ring-Die Pellet Mill to improve feed conversion ratio.' },
      { q: 'How much workshop floor space does a 1–3 t/h poultry feed line need?', a: 'A compact 1–2 t/h mash or pellet workshop typically fits inside a 40–80 m² covered barn with 4–5 m ceiling height. We provide layout drawings tailored to your building.' },
      { q: 'Can one pellet mill switch between chick, grower and finisher pellet sizes?', a: 'Yes. Swap the ring die (Ø 2.5–4.0 mm) or pair with a roller crumbler for day-old starter crumbles.' },
    ],
  },
  {
    num: '03',
    slug: 'commercial-feed-aqua',
    name: 'Commercial Feed & Aqua',
    shortName: 'Commercial Feed',
    audience: 'Commercial Feed Mills · Aqua Feed Plants · Commercial Silage Hubs',
    tags: ['Commercial Feed Mill', 'Aqua & Pelleting', 'Turnkey 1–10 t/h'],
    heroImage: '/images/solutions/sol03-commercial-hero.jpg',
    summary:
      'Industrial batching, ring-die pelleting or extrusion, counterflow cooling and quantitative bagging plants built for continuous shifts.',
    detailIntro:
      'Designed for commercial feed processors serving regional dealers and farms. Flexible ring-die and twin-screw extrusion modules switch cleanly across poultry, ruminant and floating/sinking aqua feed, backed by automated weighing, cooling and 25–50 kg bagging.',
    challenges: [
      {
        challenge: 'High labor overhead and batch weight errors slow down multi-shift output',
        approach: 'Bucket elevators, surge silos and twin-shaft paddle mixers (60–90 s cycle) keep throughput continuous with minimal operators.',
      },
      {
        challenge: 'Soft pellets break into dust during bagging and long-distance truck transport',
        approach: '304 stainless steel steam conditioning combined with counterflow cooling delivers durable, low-fines pellets ready for storage.',
      },
      {
        challenge: 'Seasonal roughage or multi-species demand requires flexible production',
        approach: 'Modular dies and optional vertical ring-die or extrusion lines let one plant serve livestock, aqua or commercial grass-pellet markets.',
      },
    ],
    steps: [
      { step: '01', label: 'Cleaning & Grinding', outputForm: 'Fine graded raw meal', machine: 'Hammer Mill Grinder', slug: 'hammer-mill-grinder', matImage: '/images/materials/mat-03-grain.jpg' },
      { step: '02', label: 'Precision Batching', outputForm: 'Fast 60–90 s uniform batch', machine: 'Twin-Shaft Paddle Mixer', slug: 'twin-shaft-paddle-mixer', matImage: '/images/materials/mat2-03-mash.jpg' },
      { step: '03', label: 'Pellet / Extrude', outputForm: 'Livestock or aqua pellets', machine: 'Ring-Die Pellet Mill', slug: 'ring-die-pellet-mill', matImage: '/images/materials/mat3-03-extruded.jpg' },
      { step: '04', label: 'Cool & Bag', outputForm: '25–50 kg sealed feed bags', machine: 'Vertical Ring-Die / Bagging', slug: 'vertical-ring-die-pellet-mill', matImage: '/images/materials/mat3-04-bagged.jpg' },
    ],
    scales: [
      { scale: 'Entry Commercial', herdOrTarget: 'Local feed supplier', dailyOutput: '1–2 t/h', equipmentSet: 'Grinder + Paddle Mixer + SZLH Pellet Mill + Cooler + Semi-Auto Bagger', powerNote: '380–415 V 3-Phase' },
      { scale: 'Mid-Size Plant', herdOrTarget: 'Regional brand / co-op', dailyOutput: '3–5 t/h', equipmentSet: 'Silo Batching + Hammer Mill + Twin-Shaft Mixer + SZLH Pellet/Extruder + Counterflow Cooler + Auto Bagger', powerNote: '380–415 V + PLC Panel' },
      { scale: 'Industrial Line', herdOrTarget: 'Multi-species feed mill', dailyOutput: '6–10 t/h', equipmentSet: 'Full Turnkey Steel Platform, Elevators, Dual Pelleting/Extrusion & Automated Palletizing Prep', powerNote: 'Custom Transformer Spec' },
    ],
    equipmentSlugs: ['hammer-mill-grinder', 'twin-shaft-paddle-mixer', 'ring-die-pellet-mill', 'vertical-ring-die-pellet-mill'],
    caseSlugs: ['vietnam-commercial-pellet-line', 'india-chaff-dealer-batch'],
    faqs: [
      { q: 'Does Fodderax provide plant layout drawings and steel platform design?', a: 'Yes. Send your factory hall length, width and clear height; our engineers supply 2D/3D layout drawings, foundation loads and electrical lists.' },
      { q: 'Can one plant produce both poultry pellets and floating fish feed?', a: 'Grinding, batching, mixing, cooling and bagging can be shared, with a ring-die pellet mill for livestock feed and a twin-screw extruder branch for floating aqua feed.' },
      { q: 'Do you send engineers abroad for commissioning?', a: 'We provide detailed installation manuals, wiring schematics, live remote video commissioning and on-site engineer dispatch when required for complete lines.' },
    ],
  },
  {
    num: '04',
    slug: 'retrofit-smart-upgrade',
    name: 'Retrofit & Smart Upgrade',
    shortName: 'Retrofit & Smart',
    audience: 'Existing Farms & Feed Workshops Upgrading Legacy Standalone Machines',
    tags: ['L1 Conveying', 'L2 PLC Batching', 'L3 Smart Monitoring'],
    heroImage: '/images/solutions/sol04-smart-hero.jpg',
    summary:
      'Connect standalone machines into dust-controlled continuous lines, add PLC weighing and scale up to remote farm monitoring in three budget-friendly phases.',
    detailIntro:
      'You do not have to scrap working standalone grinders or mixers to modernize. Our three-stage upgrade path (L1 Mechanical Linking → L2 Digital PLC Batching → L3 Smart Farm IoT) removes manual sack carrying, controls workshop dust and gives you repeatable batch records without halting daily feeding.',
    challenges: [
      {
        challenge: 'Workers manually carry heavy bags between standalone machines in dusty sheds',
        approach: 'Phase L1 links existing units with enclosed screw augers, bucket elevators, surge bins and cyclone dust collectors.',
      },
      {
        challenge: 'Ration formulas rely on operator memory with no daily usage log',
        approach: 'Phase L2 adds load-cell weighing hoppers and a centralized PLC touchscreen console with stored recipes and shift logs.',
      },
      {
        challenge: 'Owners cannot see silo levels, batch runs or barn status when off site',
        approach: 'Phase L3 connects silo sensors, barn environment controllers and production telemetry to mobile monitoring.',
      },
    ],
    steps: [
      { step: 'L1', label: 'Convey & Dedust', outputForm: 'Closed auger & cyclone flow', machine: 'Hammer Mill & Cyclone', slug: 'hammer-mill-grinder', matImage: '/images/materials/mat-03-grain.jpg' },
      { step: 'L2', label: 'PLC Batching', outputForm: 'Weighed recipes & logs', machine: 'Twin-Shaft Paddle Mixer', slug: 'twin-shaft-paddle-mixer', matImage: '/images/materials/mat2-03-mash.jpg' },
      { step: 'L3', label: 'Weighed TMR', outputForm: 'Tracked daily ration', machine: 'Vertical TMR Mixer', slug: 'vertical-tmr-mixer', matImage: '/images/materials/mat-04-tmr.jpg' },
      { step: '04', label: 'Zero Downtime', outputForm: 'Phased weekend switchover', machine: 'Horizontal TMR Mixer', slug: 'horizontal-tmr-mixer', matImage: '/images/materials/mat3-04-bagged.jpg' },
    ],
    scales: [
      { scale: 'Stage L1', herdOrTarget: 'Cut manual labor & dust', dailyOutput: 'Keep current capacity', equipmentSet: 'Screw Augers + Bucket Elevators + Surge Hoppers + Cyclone Dust Collector', powerNote: 'Standard 380 V Tie-in' },
      { scale: 'Stage L2', herdOrTarget: 'Accurate batch & cost control', dailyOutput: '+20–35% shift efficiency', equipmentSet: 'L1 + Load-Cell Weighing Hopper + Fodderax Industrial PLC Control Desk', powerNote: '380 V + 24 V Control' },
      { scale: 'Stage L3', herdOrTarget: 'Multi-shed digital ranch', dailyOutput: 'Full remote visibility', equipmentSet: 'L2 + Silo Level Sensors + Barn Environment Control & Mobile Dashboard', powerNote: '4G / LAN Telemetry' },
    ],
    equipmentSlugs: ['hammer-mill-grinder', 'twin-shaft-paddle-mixer', 'vertical-tmr-mixer', 'horizontal-tmr-mixer'],
    caseSlugs: ['kazakhstan-dairy-tmr', 'indonesia-poultry-feed-mill'],
    faqs: [
      { q: 'Can you connect Fodderax conveyors and PLC weighing to machines we already own?', a: 'Yes. Send photos, inlet/outlet heights and motor ratings of your current machines; we fabricate transition flanges and screw conveyors to match.' },
      { q: 'Will upgrading shut down our daily farm feeding?', a: 'We pre-assemble and pre-wire the PLC panel and conveying segments in our factory so site installation can be completed between feeding windows.' },
      { q: 'What language is the PLC touchscreen interface?', a: 'English is standard, with optional bilingual menus tailored to your operators.' },
    ],
  },
];

export const PROJECT_CASES: ProjectCase[] = [
  {
    slug: 'kazakhstan-dairy-tmr',
    country: 'Kazakhstan',
    regionKey: 'central-asia',
    regionName: 'Central Asia & Russia',
    customerType: '500-Head Dairy Ranch',
    solutionSlug: 'ruminant-forage-tmr',
    solutionName: 'Ruminant Forage & TMR',
    title: '500-Head Dairy Farm TMR & Winter Silage Line, Kazakhstan',
    delivered: '2026-08',
    capacity: '15–18 t/day TMR + 50 bales/h silage',
    power: '380 V / 50 Hz 3-Phase',
    heroImage: '/images/solutions/sol01-ruminant-hero.jpg',
    gallery: [
      '/images/solutions/sol01-ruminant-hero.jpg',
      '/images/delivery/del-02-crating.jpg',
      '/images/delivery/del-01-terminal.jpg',
      '/images/company/showroom-lineup.png',
    ],
    summary: 'Complete winter silage reserve and daily weighed TMR feeding setup built for harsh sub-zero forage seasons.',
    challenge:
      'With long winter months and tough dry corn stalks, the ranch experienced high stem waste and inconsistent daily milk yields when mixing rations manually.',
    solution:
      'Fodderax supplied a matched forage preparation and mixing cluster: a heavy Straw Rubbing Shredder for soft fiber, a Silage Round Baler & Wrapper for sealed winter reserves, and two Vertical TMR Mixers with load-cell scales.',
    equipment: [
      { name: 'Straw Rubbing Shredder', slug: 'straw-rubbing-shredder', qty: '1 set' },
      { name: 'Silage Round Baler & Wrapper', slug: 'silage-round-baler-wrapper', qty: '1 set' },
      { name: 'Vertical TMR Mixer', slug: 'vertical-tmr-mixer', qty: '2 sets' },
    ],
    outcomes: [
      { metric: '95%+', label: 'Roughage utilization (minimal stem waste)' },
      { metric: '2 hrs', label: 'Daily ration prep for 500 head' },
      { metric: '12+ mo', label: 'Wrapped winter silage shelf life' },
    ],
    timeline: [
      { stage: 'Selection', caption: 'Herd sizing & winter stalk review', img: '/images/company/aerial-campus-east.jpg' },
      { stage: 'Production', caption: 'Heavy frame welding & baked blue paint', img: '/images/company/mfg-01-cutting.jpg' },
      { stage: 'Test Run', caption: 'Loaded trial & signed inspection log', img: '/images/company/workshop-assembly-hall.jpg' },
      { stage: 'Packing', caption: 'Anti-rust wrap & plywood crates', img: '/images/delivery/del-02-crating.jpg' },
      { stage: 'Loading', caption: '40HQ reinforced container bracing', img: '/images/delivery/del-01-terminal.jpg' },
      { stage: 'Commissioning', caption: 'Remote video startup & operator training', img: '/images/solutions/sol01-ruminant-hero.jpg' },
    ],
  },
  {
    slug: 'indonesia-poultry-feed-mill',
    country: 'Indonesia',
    regionKey: 'se-asia',
    regionName: 'Southeast Asia',
    customerType: '45,000-Bird Layer & Broiler Farm',
    solutionSlug: 'on-farm-poultry-feed',
    solutionName: 'On-farm Poultry Feed',
    title: '3 t/h On-Farm Poultry Feed Workshop, Indonesia',
    delivered: '2026-09',
    capacity: '2.5–3.0 t/h mash & Ø 3.5 mm pellets',
    power: '380 V / 50 Hz 3-Phase',
    heroImage: '/images/solutions/sol02-poultry-hero.jpg',
    gallery: [
      '/images/solutions/sol02-poultry-hero.jpg',
      '/images/solutions/mod3-01-pellet.jpg',
      '/images/delivery/del-02-crating.jpg',
      '/images/delivery/del-03-vessel.jpg',
    ],
    summary: 'Compact on-farm maize grinding, stainless batch mixing and ring-die pelleting workshop installed inside an existing 70 m² barn.',
    challenge:
      'Commercial bagged poultry feed prices eroded farm margins, and humid storage caused bagged feed clumping during the rainy season.',
    solution:
      'Engineered a compact U-shaped layout combining a 9FQ Hammer Mill Grinder with cyclone dust collection, a 304 stainless Horizontal Ribbon Mixer and a Ring-Die Pellet Mill.',
    equipment: [
      { name: 'Hammer Mill Grinder', slug: 'hammer-mill-grinder', qty: '1 set' },
      { name: 'Horizontal Ribbon Mixer', slug: 'horizontal-ribbon-mixer', qty: '1 set' },
      { name: 'Ring-Die Pellet Mill', slug: 'ring-die-pellet-mill', qty: '1 set' },
    ],
    outcomes: [
      { metric: '3 t/h', label: 'Fresh daily on-farm feed output' },
      { metric: 'CV ≤ 5%', label: 'Uniform vitamin & premix blend' },
      { metric: '70 m²', label: 'Compact existing barn footprint' },
    ],
    timeline: [
      { stage: 'Layout', caption: 'Barn footprint & voltage matching', img: '/images/company/aerial-campus-east.jpg' },
      { stage: 'Fabrication', caption: '304 stainless trough & conditioner build', img: '/images/company/mfg-01-cutting.jpg' },
      { stage: 'Test Run', caption: 'Pelleting test video approved by client', img: '/images/company/workshop-assembly-hall.jpg' },
      { stage: 'Packing', caption: 'Moisture-barrier wrap & export crates', img: '/images/delivery/del-02-crating.jpg' },
      { stage: 'Ocean Freight', caption: 'CIF Surabaya with full CO & B/L docs', img: '/images/delivery/del-03-vessel.jpg' },
      { stage: 'Operation', caption: 'Daily fresh mash & pellet production', img: '/images/solutions/sol02-poultry-hero.jpg' },
    ],
  },
  {
    slug: 'india-chaff-dealer-batch',
    country: 'India',
    regionKey: 'south-asia',
    regionName: 'South Asia',
    customerType: 'Regional Agricultural Machinery Importer',
    solutionSlug: 'ruminant-forage-tmr',
    solutionName: 'Ruminant Forage & TMR',
    title: '40HQ Container Batch Order — 9Z Chaff Cutters, India',
    delivered: '2026-10',
    capacity: 'Mixed 0.8–4.5 t/h dairy farm models',
    power: '220 V Single-Phase & 415 V 3-Phase / 50 Hz',
    heroImage: '/images/company/showroom-lineup.png',
    gallery: [
      '/images/company/showroom-lineup.png',
      '/images/company/workshop-chaff-line.jpg',
      '/images/delivery/del-01-terminal.jpg',
      '/images/delivery/del-02-crating.jpg',
    ],
    summary: 'Repeat 40HQ wholesale container order of 9Z chaff cutters, drum cutters and spare alloy blade kits for regional dairy dealers.',
    challenge:
      'The importer needed reliable factory lead times, consistent Fodderax paint and build quality across multiple capacities, and stocked wear blades for local after-sales.',
    solution:
      'Packed an optimized 40HQ container mixing 9Z-2.5A, 9Z-4.5A and Drum Chaff Cutters with knocked-down chutes for higher container density plus matched spare blade & belt kits.',
    equipment: [
      { name: 'Chaff Cutter', slug: 'chaff-cutter', qty: 'Batch order' },
      { name: 'Drum Chaff Cutter', slug: 'drum-chaff-cutter', qty: 'Batch order' },
      { name: 'Chaff & Grain Combo', slug: 'chaff-grain-combo', qty: 'Sample units' },
    ],
    outcomes: [
      { metric: '40HQ', label: 'Space-optimized container loading' },
      { metric: '100%', label: 'Units load-tested with serial reports' },
      { metric: 'Repeat', label: 'Ongoing regional dealer replenishment' },
    ],
    timeline: [
      { stage: 'Order Plan', caption: 'Mixed SKU & spare-blade ratio finalized', img: '/images/company/showroom-wide-shredder.jpg' },
      { stage: 'Production', caption: 'Parallel line build across 9Z models', img: '/images/company/workshop-chaff-line.jpg' },
      { stage: 'QC Audit', caption: 'Video factory audit & running test', img: '/images/company/showroom-lineup.png' },
      { stage: 'Packing', caption: 'Protective wrap & palletized spares', img: '/images/delivery/del-02-crating.jpg' },
      { stage: 'Port Loading', caption: '40HQ braced dispatch via Qingdao', img: '/images/delivery/del-01-terminal.jpg' },
      { stage: 'Delivery', caption: 'Arrived Nhava Sheva with full docs', img: '/images/delivery/del-03-vessel.jpg' },
    ],
  },
  {
    slug: 'south-africa-silage-baling',
    country: 'South Africa',
    regionKey: 'africa-me',
    regionName: 'Africa & Middle East',
    customerType: 'Commercial Forage & Silage Contractor',
    solutionSlug: 'ruminant-forage-tmr',
    solutionName: 'Ruminant Forage & TMR',
    title: 'Diesel-Driven Silage Shredding & Baling Hub, South Africa',
    delivered: '2026-07',
    capacity: '4–6 t/h shredding + 55 bales/h',
    power: 'Diesel Engine & 380 V Dual Setup',
    heroImage: '/images/company/showroom-wide-shredder.jpg',
    gallery: [
      '/images/company/showroom-wide-shredder.jpg',
      '/images/delivery/del-02-crating.jpg',
      '/images/delivery/del-03-vessel.jpg',
      '/images/solutions/sol01-ruminant-hero.jpg',
    ],
    summary: 'High-density commercial baled silage production turning seasonal maize residue into transportable cattle feed bales.',
    challenge:
      'Power grid outages disrupted seasonal harvesting windows, and loose chopped forage spoiled quickly when sold to neighboring farms.',
    solution:
      'Supplied a heavy-duty Straw Rubbing Shredder with diesel power option paired with an Automatic Square Baler and Silage Round Baler & Wrapper.',
    equipment: [
      { name: 'Straw Rubbing Shredder', slug: 'straw-rubbing-shredder', qty: '1 set' },
      { name: 'Automatic Square Baler', slug: 'automatic-square-baler', qty: '1 set' },
      { name: 'Silage Round Baler & Wrapper', slug: 'silage-round-baler-wrapper', qty: '1 set' },
    ],
    outcomes: [
      { metric: 'Off-grid', label: 'Uninterrupted operation during outages' },
      { metric: '55/h', label: 'High-density wrapped silage bales' },
      { metric: 'FOB/CIF', label: 'Direct Durban sea-freight delivery' },
    ],
    timeline: [
      { stage: 'Sizing', caption: 'Diesel HP & moisture range confirmed', img: '/images/company/aerial-campus-east.jpg' },
      { stage: 'Fabrication', caption: 'Heavy wear liners & hydraulic ram build', img: '/images/company/mfg-01-cutting.jpg' },
      { stage: 'Test Run', caption: 'Full hydraulic & wrapping test video', img: '/images/company/showroom-wide-shredder.jpg' },
      { stage: 'Crating', caption: 'Export plywood cases + spare film', img: '/images/delivery/del-02-crating.jpg' },
      { stage: 'Shipping', caption: 'Ocean vessel transit to Durban', img: '/images/delivery/del-03-vessel.jpg' },
      { stage: 'Running', caption: 'Commercial bale supply across ranches', img: '/images/solutions/sol01-ruminant-hero.jpg' },
    ],
  },
  {
    slug: 'uzbekistan-beef-forage',
    country: 'Uzbekistan',
    regionKey: 'central-asia',
    regionName: 'Central Asia & Russia',
    customerType: 'Beef Fattening Feedlot (800 Head)',
    solutionSlug: 'ruminant-forage-tmr',
    solutionName: 'Ruminant Forage & TMR',
    title: '800-Head Beef Feedlot Roughage & TMR Setup, Uzbekistan',
    delivered: '2026-06',
    capacity: '8–10 t/h disc cutting + 12 m³ TMR',
    power: '380 V / 50 Hz 3-Phase',
    heroImage: '/images/solutions/sol04-smart-hero.jpg',
    gallery: [
      '/images/solutions/sol04-smart-hero.jpg',
      '/images/solutions/sol01-ruminant-hero.jpg',
      '/images/delivery/del-02-crating.jpg',
      '/images/delivery/del-01-terminal.jpg',
    ],
    summary: 'Whole-bale disc cutting and weighed horizontal/vertical TMR feeding engineered for rapid beef fattening cycles.',
    challenge:
      'Breaking apart large dry hay bales manually took four workers half a shift and created heavy dust across the feed yard.',
    solution:
      'Deployed a high-throughput Disc Chaff Cutter for whole bales feeding into a weighed Vertical TMR Mixer with centralized electrical controls.',
    equipment: [
      { name: 'Disc Chaff Cutter', slug: 'disc-chaff-cutter', qty: '1 set' },
      { name: 'Hammer Mill Grinder', slug: 'hammer-mill-grinder', qty: '1 set' },
      { name: 'Vertical TMR Mixer', slug: 'vertical-tmr-mixer', qty: '1 set' },
    ],
    outcomes: [
      { metric: 'Whole bale', label: 'Direct bale feeding without manual unwrapping' },
      { metric: '12 m³', label: 'Consistent weighed finishing rations' },
      { metric: '48 h', label: 'Direct remote technical support' },
    ],
    timeline: [
      { stage: 'Consult', caption: 'Bale dimensions & ration mix reviewed', img: '/images/company/aerial-campus-east.jpg' },
      { stage: 'Build', caption: 'Heavy flywheel disc & auger fabrication', img: '/images/company/mfg-01-cutting.jpg' },
      { stage: 'Testing', caption: 'Load-cell calibration & running trial', img: '/images/company/workshop-assembly-hall.jpg' },
      { stage: 'Packing', caption: 'Export bracing & spare hammer kit', img: '/images/delivery/del-02-crating.jpg' },
      { stage: 'Dispatch', caption: 'Overland / rail freight to Tashkent', img: '/images/delivery/del-01-terminal.jpg' },
      { stage: 'Live', caption: 'Daily beef fattening feed operation', img: '/images/solutions/sol04-smart-hero.jpg' },
    ],
  },
  {
    slug: 'vietnam-commercial-pellet-line',
    country: 'Vietnam',
    regionKey: 'se-asia',
    regionName: 'Southeast Asia',
    customerType: 'Commercial Feed & Biomass Processor',
    solutionSlug: 'commercial-feed-aqua',
    solutionName: 'Commercial Feed & Aqua',
    title: '5 t/h Commercial Ring-Die Pelleting & Bagging Line, Vietnam',
    delivered: '2026-09',
    capacity: '4–5 t/h livestock & aqua pellets',
    power: '380 V / 50 Hz 3-Phase',
    heroImage: '/images/solutions/sol03-commercial-hero.jpg',
    gallery: [
      '/images/solutions/sol03-commercial-hero.jpg',
      '/images/solutions/mod3-01-pellet.jpg',
      '/images/delivery/del-01-terminal.jpg',
      '/images/delivery/del-03-vessel.jpg',
    ],
    summary: 'Complete elevated steel-platform batching, twin-shaft mixing, SZLH ring-die pelleting, cooling and 25 kg bagging line.',
    challenge:
      'Needed to upgrade from manual batching to a commercial 5 t/h continuous line capable of running both poultry and sinking aqua pellets.',
    solution:
      'Delivered an integrated multi-stage line with bucket elevators, silos, Twin-Shaft Paddle Mixer, Ring-Die Pellet Mill with 304 stainless conditioner and automated bagging station.',
    equipment: [
      { name: 'Hammer Mill Grinder', slug: 'hammer-mill-grinder', qty: '1 set' },
      { name: 'Twin-Shaft Paddle Mixer', slug: 'twin-shaft-paddle-mixer', qty: '1 set' },
      { name: 'Ring-Die Pellet Mill', slug: 'ring-die-pellet-mill', qty: '1 set' },
    ],
    outcomes: [
      { metric: '5 t/h', label: 'Continuous multi-shift pellet output' },
      { metric: '60–90 s', label: 'Twin-shaft mixing cycle time' },
      { metric: '2–8 mm', label: 'Multi-species quick-swap ring dies' },
    ],
    timeline: [
      { stage: 'Design', caption: '3D hall layout & elevator heights', img: '/images/solutions/sol03-commercial-hero.jpg' },
      { stage: 'Build', caption: 'Silos, conditioner & gearbox build', img: '/images/solutions/mod3-01-pellet.jpg' },
      { stage: 'Test Run', caption: 'Gearbox & die trial with video proof', img: '/images/company/workshop-assembly-hall.jpg' },
      { stage: 'Crating', caption: 'Labeled crates for fast site assembly', img: '/images/delivery/del-02-crating.jpg' },
      { stage: 'Shipping', caption: 'CIF Ho Chi Minh City 40HQ load', img: '/images/delivery/del-03-vessel.jpg' },
      { stage: 'Production', caption: 'Commercial 25 kg bagged feed output', img: '/images/solutions/sol03-commercial-hero.jpg' },
    ],
  },
];

export function getRichSolution(slug: string) {
  return RICH_SOLUTIONS.find((s) => s.slug === slug);
}

export function getProjectCase(slug: string) {
  return PROJECT_CASES.find((c) => c.slug === slug);
}
