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
  pillarSlug: string;
  name: string;
  shortName: string;
  audience: string;
  tags: string[];
  heroImage: string;
  gridImage: string;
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

export interface DomesticBenchmarkCase {
  id: string;
  group: 'feed-mill' | 'ranch';
  location: string;
  badge: string;
  title: string;
  equipment: string;
  summary: string;
  image: string;
}

export const RICH_SOLUTIONS: RichSolution[] = [
  {
    num: '01',
    slug: 'ruminant-forage-tmr',
    pillarSlug: 'cattle-sheep-forage-tmr',
    name: 'Cattle & Sheep Forage, TMR & Bedding',
    shortName: 'Cattle & Sheep',
    audience: 'Dairy Farms · Beef Feedlots · Scale Sheep & Goat Ranches · Forage Hubs',
    tags: ['Dairy Cattle', 'Beef Feedlots', 'Sheep & Goats', 'Ranch Bedding'],
    heroImage: '/images/solutions/sol01-ruminant-hero.webp',
    gridImage: '/images/solutions/sol01-ranch-4grid.webp',
    summary:
      'Closed-loop roughage cutting, straw rubbing, anaerobic silage baling, pit unloading, weighed TMR mixing, barn dispensing and sawdust bedding.',
    detailIntro:
      'Engineered for year-round roughage security and steady milk yield or weight gain. Dairy and beef cattle need 2–5 cm effective fiber blended gently in FX-TV/TT vertical TMR mixers; sheep and goats perform best on 1–2 cm soft FX-SR rubbed filaments and low-height FX-TH horizontal rations.',
    challenges: [
      {
        challenge: 'Dry-season forage shortages and pit face spoilage',
        approach: 'Chop and rub local stalks with FX-SR/FX-SC, seal anaerobic bales with FX-RB, or shave bunker pits flat with FX-SU to cut spoilage by 8–15%.',
      },
      {
        challenge: 'Cattle and sheep reject hard dry stems, wasting 25–35% of straw',
        approach: 'FX-SR rubbing rotors split tough dry corn stalks along the fiber into soft silky filaments so livestock consume 95%+ without sorting.',
      },
      {
        challenge: 'Slow manual feeding and inconsistent ration nutrition across pens',
        approach: 'Weighed FX-TV stationary or FX-TT trailed TMR mixers paired with FX-FD barn dispensers deliver identical roughage-to-concentrate ratios every shift.',
      },
    ],
    steps: [
      { step: '01', label: 'Cut & Rub', outputForm: '1–5 cm soft filaments', machine: 'FX-SR Straw Shredder', slug: 'straw-rubbing-shredder', matImage: '/images/materials/mat-01-shred.webp' },
      { step: '02', label: 'Bale & Unload', outputForm: 'Sealed silage / flat pit face', machine: 'FX-RB Baler / FX-SU Unloader', slug: 'silage-round-baler-wrapper', matImage: '/images/materials/mat-02-bale.webp' },
      { step: '03', label: 'Weighed TMR', outputForm: 'Uniform total mixed ration', machine: 'FX-TV / FX-TT TMR Mixer', slug: 'vertical-tmr-mixer', matImage: '/images/materials/mat-04-tmr.webp' },
      { step: '04', label: 'Dispense & Bed', outputForm: 'Bunk ribbons + sawdust bedding', machine: 'FX-FD Dispenser / FX-WC', slug: 'feed-delivery-dispenser', matImage: '/images/materials/mat-wood-sawdust.webp' },
    ],
    scales: [
      { scale: 'Small Farm', herdOrTarget: '50–150 cattle / 200–500 sheep', dailyOutput: '2–5 t/day', equipmentSet: 'FX-CC Chaff Cutter / FX-SR + FX-HM Grinder + FX-TH03/05 Horizontal TMR', powerNote: '220–380 V or Diesel' },
      { scale: 'Medium Ranch', herdOrTarget: '150–500 cattle / 500–2,000 sheep', dailyOutput: '8–25 t/day', equipmentSet: 'FX-SR Shredder + FX-RB/SB Baler + FX-TV08/12 Vertical TMR + FX-FD Dispenser', powerNote: '380–415 V 3-Phase' },
      { scale: 'Large Scale', herdOrTarget: '500–1,200+ head dairy / beef', dailyOutput: '30+ t/day', equipmentSet: 'FX-SC / FX-TC Bale Cutter + FX-SU Pit Unloader + FX-TV16 / FX-TT16 + FX-WC Bedding', powerNote: '380–415 V / Tractor PTO' },
    ],
    equipmentSlugs: [
      'vertical-tmr-mixer',
      'trailed-tmr-mixer-wagon',
      'straw-rubbing-shredder',
      'silage-round-baler-wrapper',
      'feed-delivery-dispenser',
      'silage-pit-unloader',
    ],
    caseSlugs: ['kazakhstan-dairy-tmr', 'south-africa-silage-baling', 'uzbekistan-beef-forage'],
    faqs: [
      { q: 'How many cattle can an FX-TV or FX-TT vertical TMR mixer serve per day?', a: 'A 5–8 m³ mixer (FX-TV05/08 or FX-TT05/08) feeds 80–300 cattle across two daily batches, while 12–20 m³ twin-auger units serve 300–1,200+ head.' },
      { q: 'Should we choose stationary FX-TV + FX-FD dispenser or tractor-towed FX-TT?', a: 'For enclosed multi-shed dairies with narrow 1.6–2.0 m alleys, stationary electric FX-TV paired with an electric FX-FD feed dispenser saves 40%+ diesel cost. For open outdoor feedlots with existing 65–180 HP tractors, FX-TT mixes and dispenses in one pass.' },
      { q: 'How do you support ranches without stable three-phase electricity?', a: 'FX-CC, FX-SR, FX-SC, FX-FD, FX-SU, FX-WC and FX-BC are available with standalone diesel engines or tractor PTO shafts.' },
    ],
  },
  {
    num: '02',
    slug: 'commercial-feed-aqua',
    pillarSlug: 'commercial-feed-mills',
    name: 'Commercial Feed Mill & Pellet Lines (1–10 t/h)',
    shortName: 'Commercial Mills',
    audience: 'Regional Commercial Feed Mills · Aquafeed Extrusion Plants · Forage & Biomass Pellet Hubs',
    tags: ['Turnkey 1–10 t/h', 'Ring-Die Pelleting', 'Floating Aquafeed', 'Auxiliary Suite'],
    heroImage: '/images/solutions/sol03-commercial-hero.webp',
    gridImage: '/images/solutions/sol03-commercial-4grid.webp',
    summary:
      'Industrial 1–10 t/h continuous feed production plants combining FX-WD teardrop grinding, FX-MP twin-shaft mixing, FX-PM/PV ring-die pelleting or FX-EX extrusion, cooling and automated bagging.',
    detailIntro:
      'Designed for commercial feed processors serving regional dealers and scale livestock bases. Flexible FX-PM steam ring-die, FX-PV high-fiber vertical ring-die and FX-EX floating aquafeed extrusion lines integrate seamlessly with all 10 standalone upstream and downstream auxiliary systems (FX-SL63, FX-FE, FX-SLC, FX-SLE, FX-SLB, FX-DF, FX-DR, FX-CL, FX-CR and FX-BG).',
    challenges: [
      {
        challenge: 'High labor overhead and batch weight errors slow multi-shift output',
        approach: 'FX-SL bucket elevators, surge silos, FX-WD teardrop mills and FX-MP twin-shaft mixers (45–90 s cycle) keep continuous shifts steady with 2–4 operators.',
      },
      {
        challenge: 'Soft pellets crumble into fines during bagging and long truck hauls',
        approach: '304 stainless steam conditioning on FX-PM paired with FX-CL counterflow cooling and FX-CR grading sieves delivers durable, dust-free pellets.',
      },
      {
        challenge: 'Serving both livestock pellets and floating fish or high-fiber grass pellets',
        approach: 'Modular FX-PM, FX-EX twin/single-screw aquafeed extruder and FX-PV vertical ring-die modules share upstream cleaning, batching and downstream bagging.',
      },
    ],
    steps: [
      { step: '01', label: 'Clean & Fine Grind', outputForm: 'Uniform 1.5–4 mm graded meal', machine: 'FX-WD Water-Drop Mill', slug: 'water-drop-hammer-mill', matImage: '/images/materials/mat-03-grain.webp' },
      { step: '02', label: 'Fast Batch Mix', outputForm: '45–90 s CV ≤ 5% mash', machine: 'FX-MP Twin-Shaft Mixer', slug: 'twin-shaft-paddle-mixer', matImage: '/images/materials/mat2-03-mash.webp' },
      { step: '03', label: 'Pellet / Extrude', outputForm: 'Livestock or 12–24 h floating aqua', machine: 'FX-PM Mill / FX-EX Extruder', slug: 'ring-die-pellet-mill', matImage: '/images/materials/mat3-03-extruded.webp' },
      { step: '04', label: 'Dry, Cool & Bag', outputForm: '25–50 kg ±0.2% sealed bags', machine: 'FX-CL Cooler & FX-BG Bagger', slug: 'counterflow-pellet-cooler', matImage: '/images/materials/mat3-04-bagged.webp' },
    ],
    scales: [
      { scale: 'Entry Commercial Mill', herdOrTarget: 'Regional dealer / co-op', dailyOutput: '1–2 t/h', equipmentSet: 'FX-WD5640 + FX-MP500 + FX-PM250 (or FX-EX80) + FX-CL Cooler & FX-BG Bagger', powerNote: '380–415 V 3-Phase · 2–3 staff' },
      { scale: 'Regional Feed Mill', herdOrTarget: 'Multi-species brand', dailyOutput: '3–5 t/h', equipmentSet: 'FX-SL Silos + FX-WD6660 + FX-MP1000 + FX-PM320/350 + Full FX-CL/CR/DF/BG Suite', powerNote: '380–415 V + Steam + FX-PL Panel' },
      { scale: 'Industrial Scale Line', herdOrTarget: 'Commercial distribution plant', dailyOutput: '5–10 t/h', equipmentSet: 'Steel Platform + FX-WD6680 + FX-MP2000 + FX-PM420 + Central FX-PL Batching Desk', powerNote: 'Custom Transformer Spec' },
    ],
    equipmentSlugs: [
      'ring-die-pellet-mill',
      'vertical-ring-die-pellet-mill',
      'feed-aquafeed-extruder',
      'twin-shaft-paddle-mixer',
      'water-drop-hammer-mill',
      'uniform-impeller-screw-feeder',
      'counterflow-pellet-cooler',
      'automatic-bagging-scale',
    ],
    caseSlugs: ['vietnam-commercial-pellet-line', 'india-chaff-dealer-batch'],
    faqs: [
      { q: 'Does Fodderax provide full plant CAD layouts and steel platform drawings?', a: 'Yes. Send your workshop length, width and clear eaves height; our engineers design 2D/3D layout drawings, foundation loads and electrical schedules.' },
      { q: 'Can one commercial plant produce both poultry pellets and floating fish feed?', a: 'Yes. Upstream FX-WD grinding, FX-SL silos and FX-MP mixing can feed both an FX-PM ring-die pellet branch and an FX-EX floating aquafeed extrusion & FX-DR dryer branch.' },
      { q: 'Do you support on-site commissioning for complete 1–10 t/h plants?', a: 'Yes. Every plant ships with numbered modules, wiring schematics, factory test videos, live remote commissioning and optional on-site engineer dispatch.' },
    ],
  },
  {
    num: '03',
    slug: 'on-farm-poultry-feed',
    pillarSlug: 'poultry-self-mix-workshops',
    name: 'Poultry & On-Farm Self-Mix Workshops (0.3–3 t/h)',
    shortName: 'Poultry Self-Mix',
    audience: 'Layer Farms · Broiler Houses · Duck & Smallholder Concentrate Workshops',
    tags: ['Layers & Broilers', 'Boiler-Free Pellets', '304 SS Mixing', '0.3–3 t/h'],
    heroImage: '/images/solutions/sol02-poultry-hero.webp',
    gridImage: '/images/solutions/sol02-poultry-4grid.webp',
    summary:
      'Convert local maize, soybean meal and premix into fresh uniform mash or boiler-free pellets right inside a compact farm shed.',
    detailIntro:
      'Feed drives 65–70% of poultry production cost. A compact on-farm self-mix workshop pairing FX-MS maize shelling, FX-HM cyclone hammer milling, FX-MR 304 stainless ribbon mixing and boiler-free FX-PF flat-die pelleting eliminates bagged feed markups while protecting flock uniformity.',
    challenges: [
      {
        challenge: 'Bagged commercial feed prices fluctuate and stale bags lose nutrition in humid climates',
        approach: 'Source local whole maize and soybean meal directly and produce fresh daily mash or pellets on site.',
      },
      {
        challenge: 'Uneven vitamin and mineral mixing reduces egg laying rate and flock uniformity',
        approach: 'FX-MR 304 stainless double-helix ribbon mixers blend micro-premixes cleanly in 3–8 minutes with zero rust contamination.',
      },
      {
        challenge: 'Small and medium farms want poultry pellets without buying or operating a steam boiler',
        approach: 'FX-PF Flat-Die Pellet Mills (90–1,100 kg/h) use natural roller-die friction heat (65–75 °C) to form dense Ø 2.5–10 mm pellets boiler-free.',
      },
    ],
    steps: [
      { step: '01', label: 'Shell Maize', outputForm: '≥ 98% clean intact kernels', machine: 'FX-MS Husker & Sheller', slug: 'maize-husker-sheller', matImage: '/images/materials/mat2-01-maize.webp' },
      { step: '02', label: 'Cyclone Grind', outputForm: '1.5–4.0 mm dust-free meal', machine: 'FX-HM Cyclone Hammer Mill', slug: 'hammer-mill-grinder', matImage: '/images/materials/mat-03-grain.webp' },
      { step: '03', label: '304 SS Mix', outputForm: 'Uniform mash + premix', machine: 'FX-MR Ribbon Mixer', slug: 'horizontal-ribbon-mixer', matImage: '/images/materials/mat2-03-mash.webp' },
      { step: '04', label: 'Pelletize', outputForm: 'Ø 2.5–4.5 mm graded pellets', machine: 'FX-PF Flat-Die / FX-PM', slug: 'flat-die-pellet-mill', matImage: '/images/materials/mat2-04-pellets.webp' },
    ],
    scales: [
      { scale: 'Small Self-Mix Shed', herdOrTarget: '10k–30k layers / 0.5–1 t/h', dailyOutput: '0.5–1.0 t/h mash', equipmentSet: 'FX-MS Sheller + FX-HM36/40 Cyclone Grinder + FX-MR500 304 SS Ribbon Mixer', powerNote: '220–380 V 50/60 Hz' },
      { scale: 'Medium Farm Workshop', herdOrTarget: '30k–100k birds / 1–3 t/h', dailyOutput: '0.3–1.1 t/h boiler-free pellets', equipmentSet: 'FX-HM50/60 Grinder + FX-MR1000 Mixer + FX-PF260/300 Boiler-Free Flat-Die Mill', powerNote: '380–415 V 3-Phase or Diesel' },
      { scale: 'Large Poultry Base', herdOrTarget: '100k+ birds / 3–5+ t/h', dailyOutput: '3.0–5.0 t/h steam pellets', equipmentSet: 'Ch. 02 Upgrade: FX-WD Grinder + FX-MP Paddle Mixer + FX-PM Ring-Die + FX-CL/CR', powerNote: '380–415 V + Steam Boiler' },
    ],
    equipmentSlugs: [
      'horizontal-ribbon-mixer',
      'hammer-mill-grinder',
      'flat-die-pellet-mill',
      'maize-husker-sheller',
    ],
    caseSlugs: ['indonesia-poultry-feed-mill', 'vietnam-commercial-pellet-line'],
    faqs: [
      { q: 'Do layer farms need pellets or is mash feed sufficient?', a: 'Most layer farms run efficiently on uniform 3–4 mm mash using FX-HM + FX-MR. Broiler and duck farms add FX-PF (boiler-free up to 1.1 t/h) or Pillar 02 FX-PM (steam ring-die 1–12 t/h) to improve feed conversion ratio.' },
      { q: 'How much floor space does a 0.5–2 t/h self-mix workshop require?', a: 'A compact U-shaped or straight workshop fits inside a clean 40–80 m² shed with 4–5 m ceiling height. We tailor the layout to your barn.' },
      { q: 'Can the FX-PF Flat-Die Mill also make sheep or rabbit pellets?', a: 'Yes. By swapping the reversible alloy flat die (Ø 2.5–10 mm), one FX-PF unit handles poultry pellets, rabbit pellets and smallholder sheep concentrate.' },
    ],
  },
  {
    num: '04',
    slug: 'retrofit-smart-upgrade',
    pillarSlug: 'retrofit-smart-upgrade',
    name: 'Ranch & Mill Retrofit & Smart Upgrade',
    shortName: 'Retrofit & Smart',
    audience: 'Existing Ranches & Feed Workshops Modernizing Legacy Standalone Machines',
    tags: ['L1 Conveying & Dust', 'L2 FX-PL PLC Batching', 'L3 Smart Ranch IoT'],
    heroImage: '/images/solutions/sol04-smart-hero.webp',
    gridImage: '/images/solutions/sol04-retrofit-smart-4grid-v2.webp',
    summary:
      'Upgrade working standalone machines in three modular phases: L1 enclosed conveying & dust capture, L2 FX-PL PLC weighing & batching, and L3 smart silo & mobile ranch monitoring.',
    detailIntro:
      'You do not have to scrap working grinders or mixers to cut labor and improve batch accuracy. Start with L1 mechanical conveying and dust control today, then expand seamlessly into L2 FX-PL digital PLC weighing and L3 mobile barn/silo automation with minimal downtime.',
    challenges: [
      {
        challenge: 'Manual sack carrying between standalone machines creates heavy labor and shed dust',
        approach: 'Stage L1 links existing machines with enclosed FX-SL screw augers, bucket elevators, buffer bins and FX-DF pulse/cyclone dust capture.',
      },
      {
        challenge: 'Rations rely on operator guesswork with no daily formula log or cost control',
        approach: 'Stage L2 installs an FX-PL touchscreen PLC batching desk and load-cell weighing scales with stored recipes and shift totals.',
      },
      {
        challenge: 'Owners lack visibility into silo stock, barn climate and feeding completion off site',
        approach: 'Stage L3 connects silo level probes, Temp/RH/NH₃ barn sensors and feeding telemetry to an English web & mobile dashboard.',
      },
    ],
    steps: [
      { step: 'L1', label: 'Mechanical Link', outputForm: 'Closed auger & dust-free shed', machine: 'FX-SL & FX-DF Retrofit', slug: 'hammer-mill-grinder', matImage: '/images/solutions/sol4-c1-l1.webp' },
      { step: 'L2', label: 'FX-PL Batching', outputForm: 'Weighed recipes & shift logs', machine: 'FX-PL PLC Weighing Desk', slug: 'twin-shaft-paddle-mixer', matImage: '/images/solutions/sol4-c2-l2.webp' },
      { step: 'L3', label: 'Smart Ranch IoT', outputForm: 'Silo, climate & mobile alerts', machine: 'Smart Ranch App & Sensors', slug: 'vertical-tmr-mixer', matImage: '/images/solutions/sol4-c3-l3.webp' },
      { step: '04', label: 'Weekend Cutover', outputForm: 'Pre-wired zero-disruption tie-in', machine: 'Factory Pre-Tested Kits', slug: 'horizontal-tmr-mixer', matImage: '/images/solutions/mod4-02-plc.webp' },
    ],
    scales: [
      { scale: 'Stage L1 · Mechanical Link', herdOrTarget: 'Cut manual lifting & shed dust', dailyOutput: 'Keep current capacity', equipmentSet: 'FX-SL Screw / Bucket Conveyors + FX-DF Cyclone / Pulse Filter + Motor Interlocks', powerNote: '1–2 day tie-in · 380 V' },
      { scale: 'Stage L2 · Digital PLC', herdOrTarget: 'Repeatable recipes & logs', dailyOutput: '+20–35% shift efficiency', equipmentSet: 'L1 + FX-PL PLC Batching Desk + Load-Cell Weighing Hopper & TMR Scale Logs', powerNote: 'Pre-wired factory cabinet' },
      { scale: 'Stage L3 · Smart & AI Ranch', herdOrTarget: '24/7 barn climate & silo alerts', dailyOutput: 'Full remote visibility', equipmentSet: 'L2 + Temp/RH/NH₃ Barn Probes, Auto Fans/Curtains, Silo Level & Mobile App', powerNote: 'Modular LAN / 4G IoT' },
    ],
    equipmentSlugs: ['water-drop-hammer-mill', 'twin-shaft-paddle-mixer', 'vertical-tmr-mixer', 'horizontal-tmr-mixer'],
    caseSlugs: ['kazakhstan-dairy-tmr', 'indonesia-poultry-feed-mill'],
    faqs: [
      { q: 'Can you connect Fodderax conveyors and FX-PL weighing to machines we already own?', a: 'Yes. Send photos, inlet/outlet heights and motor ratings of your existing equipment; we fabricate matched transition flanges, augers and pre-wired control cabinets.' },
      { q: 'Will retrofitting halt our daily feeding schedule?', a: 'Because ductwork, brackets and FX-PL cabinets arrive pre-wired and factory-tested, installation ties in cleanly across a 1–2 day weekend window between feeding shifts.' },
      { q: 'What language is the FX-PL touchscreen and Smart Ranch mobile app?', a: 'English is standard across PLC HMI screens, web dashboards and mobile alerts, with optional bilingual menus.' },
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
    solutionName: 'Cattle & Sheep Forage, TMR & Bedding',
    title: '500-Head Dairy Farm TMR & Winter Silage Line, Kazakhstan',
    delivered: '2026-08',
    capacity: '15–18 t/day TMR + 55 bales/h silage',
    power: '380 V / 50 Hz 3-Phase',
    heroImage: '/images/cases/case-08-im-dual-tmr.webp',
    gallery: [
      '/images/cases/case-08-im-dual-tmr.webp',
      '/images/delivery/del-v2-03-tmr-trailer.webp',
      '/images/delivery/del-v2-02-container-crate.webp',
      '/images/company/showroom-arch-v2.webp',
    ],
    summary: 'Complete winter silage reserve and daily weighed FX-TV stationary vertical TMR feeding center engineered for sub-zero forage seasons.',
    challenge:
      'With long winter months and tough dry corn stalks, the ranch experienced high stem waste and inconsistent daily milk yields when mixing rations manually.',
    solution:
      'Fodderax supplied a matched Pillar 01 setup: an FX-SR60 Straw Rubbing Shredder for soft fiber, an FX-RB55 Silage Round Baler & Wrapper for sealed winter reserves, and two FX-TV12 Vertical TMR Mixers with load-cell scales.',
    equipment: [
      { name: 'FX-SR Straw Rubbing Shredder', slug: 'straw-rubbing-shredder', qty: '1 set' },
      { name: 'FX-RB Silage Round Baler & Wrapper', slug: 'silage-round-baler-wrapper', qty: '1 set' },
      { name: 'FX-TV Vertical TMR Mixer', slug: 'vertical-tmr-mixer', qty: '2 sets' },
    ],
    outcomes: [
      { metric: '95%+', label: 'Roughage utilization (minimal stem waste)' },
      { metric: '2 hrs', label: 'Daily ration prep for 500 head' },
      { metric: '12+ mo', label: 'Wrapped winter silage shelf life' },
    ],
    timeline: [
      { stage: 'Selection', caption: 'Herd sizing & winter stalk review', img: '/images/service/service-01-presales.webp' },
      { stage: 'Production', caption: 'Heavy frame welding & baked blue paint', img: '/images/company/mfg-01-cutting.webp' },
      { stage: 'Test Run', caption: 'Loaded trial & signed inspection log', img: '/images/company/workshop-assembly-hall.webp' },
      { stage: 'Packing', caption: 'Fodderax export crates & 40HQ loading', img: '/images/delivery/del-v2-02-container-crate.webp' },
      { stage: 'Dispatch', caption: 'Multi-unit TMR flatbed & port transfer', img: '/images/delivery/del-v2-03-tmr-trailer.webp' },
      { stage: 'Commissioning', caption: 'Daily dual-TMR ranch operation', img: '/images/cases/case-08-im-dual-tmr.webp' },
    ],
  },
  {
    slug: 'indonesia-poultry-feed-mill',
    country: 'Indonesia',
    regionKey: 'se-asia',
    regionName: 'Southeast Asia',
    customerType: '45,000-Bird Layer & Broiler Farm',
    solutionSlug: 'on-farm-poultry-feed',
    solutionName: 'Poultry & Self-Mix Feed Workshops',
    title: '3 t/h On-Farm Poultry Feed Workshop, Indonesia',
    delivered: '2026-09',
    capacity: '2.5–3.0 t/h mash target; 1.0–2.0 t/h pelleting reference (FX-PM250, Ø 3.5 mm)',
    power: '380 V / 50 Hz 3-Phase',
    heroImage: '/images/cases/case-indonesia-compact.webp',
    gallery: [
      '/images/cases/case-indonesia-compact.webp',
      '/images/solutions/sol02-poultry-hero.webp',
      '/images/delivery/del-v2-01-crane-loading.webp',
      '/images/delivery/del-v2-02-container-crate.webp',
    ],
    summary: 'Compact on-farm maize grinding, 304 stainless batch mixing and ring-die pelleting workshop installed inside an existing 70 m² barn.',
    challenge:
      'Commercial bagged poultry feed prices eroded farm margins, and humid storage caused bagged feed clumping during the rainy season.',
    solution:
      'Engineered a compact U-shaped layout combining an FX-HM60 Cyclone Hammer Mill Grinder, an FX-MR1000 304 stainless Horizontal Ribbon Mixer and an FX-PM250 Ring-Die Pellet Mill.',
    equipment: [
      { name: 'FX-HM Cyclone Hammer Mill', slug: 'hammer-mill-grinder', qty: '1 set' },
      { name: 'FX-MR Horizontal Ribbon Mixer', slug: 'horizontal-ribbon-mixer', qty: '1 set' },
      { name: 'FX-PM Ring-Die Pellet Mill', slug: 'ring-die-pellet-mill', qty: '1 set' },
    ],
    outcomes: [
      { metric: 'Up to 3 t/h mash', label: 'FX-PM250 pelleting reference: 1.0–2.0 t/h' },
      { metric: 'CV ≤ 5%', label: 'Uniform vitamin & premix blend' },
      { metric: '70 m²', label: 'Compact existing barn footprint' },
    ],
    timeline: [
      { stage: 'Layout', caption: 'Barn footprint & voltage matching', img: '/images/service/service-01-presales.webp' },
      { stage: 'Engineering', caption: '304 stainless trough & blueprint sign-off', img: '/images/service/service-02-production.webp' },
      { stage: 'Test Run', caption: 'Pelleting test video approved by client', img: '/images/company/workshop-assembly-hall.webp' },
      { stage: 'Loading', caption: 'Overhead crane loading at Zhengzhou bay', img: '/images/delivery/del-v2-01-crane-loading.webp' },
      { stage: 'Container', caption: 'CIF Surabaya 40HQ branded plywood crate', img: '/images/delivery/del-v2-02-container-crate.webp' },
      { stage: 'Operation', caption: 'Daily fresh mash & pellet production', img: '/images/cases/case-indonesia-compact.webp' },
    ],
  },
  {
    slug: 'india-chaff-dealer-batch',
    country: 'India',
    regionKey: 'south-asia',
    regionName: 'South Asia',
    customerType: 'Regional Agricultural Machinery Importer',
    solutionSlug: 'ruminant-forage-tmr',
    solutionName: 'Cattle & Sheep Forage, TMR & Bedding',
    title: '40HQ Container Batch Order — FX-CC Chaff Cutters, India',
    delivered: '2026-10',
    capacity: 'Mixed 0.8–4.5 t/h dairy farm models',
    power: '220 V Single-Phase & 415 V 3-Phase / 50 Hz',
    heroImage: '/images/delivery/del-v2-04-crusher-fleet.webp',
    gallery: [
      '/images/delivery/del-v2-04-crusher-fleet.webp',
      '/images/company/showroom-arch-v2.webp',
      '/images/company/workshop-chaff-line.webp',
      '/images/delivery/del-v2-02-container-crate.webp',
    ],
    summary: 'Repeat 40HQ wholesale container order of FX-CC chaff cutters, FX-CD drum cutters and spare alloy blade kits for regional dairy dealers.',
    challenge:
      'The importer needed reliable factory lead times, consistent Fodderax deep-blue baked finish across capacities, and stocked wear blades for local after-sales.',
    solution:
      'Packed an optimized 40HQ container mixing FX-CC25, FX-CC45 and FX-CD30 Drum Chaff Cutters with knocked-down chutes for higher container density plus matched spare blade & belt kits.',
    equipment: [
      { name: 'FX-CC Chaff Cutter', slug: 'chaff-cutter', qty: 'Batch order' },
      { name: 'FX-CD Drum Chaff Cutter', slug: 'drum-chaff-cutter', qty: 'Batch order' },
      { name: 'FX-CG Chaff & Grain Combo', slug: 'chaff-grain-combo', qty: 'Sample units' },
    ],
    outcomes: [
      { metric: '40HQ', label: 'Space-optimized container loading' },
      { metric: '100%', label: 'Units load-tested with serial reports' },
      { metric: 'Repeat', label: 'Ongoing regional dealer replenishment' },
    ],
    timeline: [
      { stage: 'Order Plan', caption: 'Mixed FX-CC/CD SKU & spare-blade ratio', img: '/images/company/showroom-arch-v2.webp' },
      { stage: 'Production', caption: 'Parallel line build across FX-CC models', img: '/images/company/workshop-chaff-line.webp' },
      { stage: 'QC Audit', caption: 'Video factory audit & running test', img: '/images/service/service-02-production.webp' },
      { stage: 'Staging', caption: 'Finished batch fleet staged for loading', img: '/images/delivery/del-v2-04-crusher-fleet.webp' },
      { stage: 'Container', caption: '40HQ braced dispatch via Qingdao', img: '/images/delivery/del-v2-02-container-crate.webp' },
      { stage: 'After-Sales', caption: 'Factory spares & dealer support desk', img: '/images/service/service-03-aftersales.webp' },
    ],
  },
  {
    slug: 'south-africa-silage-baling',
    country: 'South Africa',
    regionKey: 'africa-me',
    regionName: 'Africa & Middle East',
    customerType: 'Commercial Forage & Silage Contractor',
    solutionSlug: 'ruminant-forage-tmr',
    solutionName: 'Cattle & Sheep Forage, TMR & Bedding',
    title: 'Diesel-Driven Silage Shredding & Baling Hub, South Africa',
    delivered: '2026-07',
    capacity: '4–6 t/h shredding + 55 bales/h',
    power: 'Diesel Engine & 380 V Dual Setup',
    heroImage: '/images/cases/case-11-ningxia-discharge.webp',
    gallery: [
      '/images/cases/case-11-ningxia-discharge.webp',
      '/images/company/showroom-wide-shredder.webp',
      '/images/delivery/del-v2-01-crane-loading.webp',
      '/images/delivery/del-v2-02-container-crate.webp',
    ],
    summary: 'High-density commercial baled silage production turning seasonal maize residue into transportable cattle feed bales.',
    challenge:
      'Power grid outages disrupted seasonal harvesting windows, and loose chopped forage spoiled quickly when sold to neighboring farms.',
    solution:
      'Supplied a heavy-duty FX-SR60 Straw Rubbing Shredder with diesel power option paired with an FX-SB60 Automatic Square Baler and FX-RB55 Silage Round Baler & Wrapper.',
    equipment: [
      { name: 'FX-SR Straw Rubbing Shredder', slug: 'straw-rubbing-shredder', qty: '1 set' },
      { name: 'FX-SB Automatic Square Baler', slug: 'automatic-square-baler', qty: '1 set' },
      { name: 'FX-RB Silage Round Baler & Wrapper', slug: 'silage-round-baler-wrapper', qty: '1 set' },
    ],
    outcomes: [
      { metric: 'Off-grid', label: 'Uninterrupted operation during outages' },
      { metric: '55/h', label: 'High-density wrapped silage bales' },
      { metric: 'FOB/CIF', label: 'Direct Durban sea-freight delivery' },
    ],
    timeline: [
      { stage: 'Sizing', caption: 'Diesel HP & moisture range confirmed', img: '/images/service/service-01-presales.webp' },
      { stage: 'Fabrication', caption: 'Heavy wear liners & hydraulic ram build', img: '/images/company/mfg-01-cutting.webp' },
      { stage: 'Test Run', caption: 'Full hydraulic & wrapping test video', img: '/images/company/showroom-wide-shredder.webp' },
      { stage: 'Loading', caption: 'Factory crane loading wrapped machines', img: '/images/delivery/del-v2-01-crane-loading.webp' },
      { stage: 'Container', caption: 'Export plywood cases + spare film', img: '/images/delivery/del-v2-02-container-crate.webp' },
      { stage: 'Running', caption: 'Commercial bale & ration supply on site', img: '/images/cases/case-11-ningxia-discharge.webp' },
    ],
  },
  {
    slug: 'uzbekistan-beef-forage',
    country: 'Uzbekistan',
    regionKey: 'central-asia',
    regionName: 'Central Asia & Russia',
    customerType: 'Beef Fattening Feedlot (800 Head)',
    solutionSlug: 'ruminant-forage-tmr',
    solutionName: 'Cattle & Sheep Forage, TMR & Bedding',
    title: '800-Head Beef Feedlot Bale Cutting & Trailed TMR Setup, Uzbekistan',
    delivered: '2026-06',
    capacity: '8–10 t/h bale cutting + 12 m³ PTO TMR',
    power: '380 V / 50 Hz + Tractor PTO',
    heroImage: '/images/cases/case-09-xinjiang-towed.webp',
    gallery: [
      '/images/cases/case-09-xinjiang-towed.webp',
      '/images/cases/case-10-hlj-dairy.webp',
      '/images/delivery/del-v2-03-tmr-trailer.webp',
      '/images/delivery/del-v2-02-container-crate.webp',
    ],
    summary: 'Whole-bale FX-TC rotary tub cutting and weighed FX-TT12 trailed PTO TMR feeding engineered for rapid beef fattening cycles.',
    challenge:
      'Breaking apart large dry hay bales manually took four workers half a shift and created heavy dust across the open feed yard.',
    solution:
      'Deployed a high-throughput FX-TC250 Rotary Tub Hay Cutter for whole bales paired with a tractor-towed FX-TT12 Trailed TMR Mixer Wagon with digital load-cell scale.',
    equipment: [
      { name: 'FX-TC Rotary Tub Hay Cutter', slug: 'disc-chaff-cutter', qty: '1 set' },
      { name: 'FX-TT Trailed TMR Mixer Wagon', slug: 'trailed-tmr-mixer-wagon', qty: '1 set' },
      { name: 'FX-HM Cyclone Hammer Mill', slug: 'hammer-mill-grinder', qty: '1 set' },
    ],
    outcomes: [
      { metric: 'Whole bale', label: 'Direct bale feeding without manual untying' },
      { metric: '12 m³', label: 'Consistent weighed finishing rations' },
      { metric: '48 h', label: 'Response to standard fault reports' },
    ],
    timeline: [
      { stage: 'Consult', caption: 'Bale size & tractor PTO HP reviewed', img: '/images/service/service-01-presales.webp' },
      { stage: 'Build', caption: 'Heavy tub cutter & auger fabrication', img: '/images/company/mfg-01-cutting.webp' },
      { stage: 'Testing', caption: 'Load-cell calibration & running trial', img: '/images/company/workshop-assembly-hall.webp' },
      { stage: 'Dispatch', caption: 'Heavy flatbed TMR fleet loading', img: '/images/delivery/del-v2-03-tmr-trailer.webp' },
      { stage: 'Freight', caption: 'Overland rail / truck transit to Tashkent', img: '/images/delivery/del-v2-02-container-crate.webp' },
      { stage: 'Live', caption: 'Daily tractor-towed TMR bunk feeding', img: '/images/cases/case-09-xinjiang-towed.webp' },
    ],
  },
  {
    slug: 'vietnam-commercial-pellet-line',
    country: 'Vietnam',
    regionKey: 'se-asia',
    regionName: 'Southeast Asia',
    customerType: 'Commercial Feed & Aquafeed Processor',
    solutionSlug: 'commercial-feed-aqua',
    solutionName: 'Commercial Feed Mill & Pellet Lines',
    title: '5 t/h Commercial Ring-Die Pelleting & Bagging Line, Vietnam',
    delivered: '2026-09',
    capacity: '4–5 t/h livestock & aqua pellets',
    power: '380 V / 50 Hz 3-Phase',
    heroImage: '/images/cases/case-01-henan-plant.webp',
    gallery: [
      '/images/cases/case-01-henan-plant.webp',
      '/images/cases/case-02-shandong-elevators.webp',
      '/images/cases/case-06-sichuan-cooler.webp',
      '/images/delivery/del-v2-05-silos-truck.webp',
    ],
    summary: 'Complete elevated steel-platform batching, FX-WD grinding, FX-MP twin-shaft mixing, FX-PM350 ring-die pelleting, cooling and 25 kg bagging line.',
    challenge:
      'Needed to upgrade from manual batching to a commercial 5 t/h continuous line capable of running both poultry and sinking aqua pellets.',
    solution:
      'Delivered an integrated multi-stage line with FX-SL silos & elevators, FX-WD6660 Water-Drop Hammer Mill, FX-MP1000 Twin-Shaft Paddle Mixer, FX-PM350 Ring-Die Pellet Mill, FX-CL Cooler and FX-BG bagging station.',
    equipment: [
      { name: 'FX-WD Water-Drop Hammer Mill', slug: 'water-drop-hammer-mill', qty: '1 set' },
      { name: 'FX-MP Twin-Shaft Paddle Mixer', slug: 'twin-shaft-paddle-mixer', qty: '1 set' },
      { name: 'FX-PM Ring-Die Pellet Mill', slug: 'ring-die-pellet-mill', qty: '1 set' },
    ],
    outcomes: [
      { metric: '5 t/h', label: 'Continuous multi-shift pellet output' },
      { metric: '60–90 s', label: 'Twin-shaft mixing cycle time' },
      { metric: '2–10 mm', label: 'Multi-species quick-swap ring dies' },
    ],
    timeline: [
      { stage: 'Design', caption: '3D hall layout & elevator blueprint sign-off', img: '/images/service/service-02-production.webp' },
      { stage: 'Build', caption: 'Silos, conditioner & gearbox build', img: '/images/cases/case-02-shandong-elevators.webp' },
      { stage: 'Test Run', caption: 'Gearbox & die trial with video proof', img: '/images/company/workshop-assembly-hall.webp' },
      { stage: 'Dispatch', caption: 'Batch silo & auger fleet shipment', img: '/images/delivery/del-v2-05-silos-truck.webp' },
      { stage: 'Container', caption: 'CIF Ho Chi Minh City 40HQ load', img: '/images/delivery/del-v2-02-container-crate.webp' },
      { stage: 'Production', caption: 'Commissioned 5 t/h commercial feed plant', img: '/images/cases/case-01-henan-plant.webp' },
    ],
  },
];

export const DOMESTIC_BENCHMARK_CASES: DomesticBenchmarkCase[] = [
  {
    id: 'cn-01',
    group: 'feed-mill',
    location: 'Henan · Central China',
    badge: '3–5 t/h Turnkey Plant',
    title: 'Integrated Poultry & Ruminant Pellet Production Line',
    equipment: 'FX-WD Hammer Mill · FX-MP Mixer · Dual FX-SL Silos · FX-PM Mill · FX-CL Cooler · Dual FX-PL Desks',
    summary: 'Full single-floor crushing, weighed mixing, twin conical buffer bins, counterflow cooling and dual PLC control consoles.',
    image: '/images/cases/case-01-henan-plant.webp',
  },
  {
    id: 'cn-02',
    group: 'feed-mill',
    location: 'Shandong · East China',
    badge: '2–3 t/h Steel Platform',
    title: 'Multi-Elevator Steel-Platform Commercial Feed Line',
    equipment: '4× FX-SL Bucket Elevators · FX-MP Mixer · FX-PM320 · FX-CL Cooler',
    summary: 'Compact steel-mezzanine tower with four enclosed bucket elevators and central PLC console inside a 6.5 m warehouse.',
    image: '/images/cases/case-02-shandong-elevators.webp',
  },
  {
    id: 'cn-03',
    group: 'feed-mill',
    location: 'Hebei · North China',
    badge: '1–2 t/h Compact Line',
    title: 'Compact Ring-Die Pellet & Counterflow Cooling Line',
    equipment: 'FX-HM Grinder · Mixer · FX-PM250 · FX-CL Counterflow Cooler',
    summary: 'Entry-scale commercial workshop combining grinding, mixing, pelleting and cyclone dust capture inside a 90 m² bay.',
    image: '/images/cases/case-03-hebei-compact.webp',
  },
  {
    id: 'cn-04',
    group: 'feed-mill',
    location: 'Inner Mongolia · North China',
    badge: '9-Silo Batching',
    title: '9-Silo Automated Macro-Batching & Auger Station',
    equipment: '9× FX-SL Raw-Material Bins · Inclined Screw Augers · FX-PL Panel',
    summary: 'Continuous nine-ingredient macro-batching line handling maize, soybean meal, alfalfa meal and mineral concentrates.',
    image: '/images/cases/case-04-im-9silos.webp',
  },
  {
    id: 'cn-05',
    group: 'feed-mill',
    location: 'Jiangsu · East China',
    badge: '304 Stainless Premix',
    title: '304 Stainless Micro-Batching & Aquafeed Premix Floor',
    equipment: '304 Stainless Cones · Closed Screw Feeders · FX-DF Dust Headers',
    summary: 'Corrosion-resistant stainless multi-hopper dosing gallery built for aquafeed recipes, minerals and vitamin premixes.',
    image: '/images/cases/case-05-jiangsu-stainless.webp',
  },
  {
    id: 'cn-06',
    group: 'feed-mill',
    location: 'Sichuan · Southwest China',
    badge: 'Cooling & Grading',
    title: 'Counterflow Pellet Cooling & Vibrating Screener Unit',
    equipment: 'FX-CL Counterflow Cooler · FX-CR Vibrating Screener · Cyclone',
    summary: 'Post-pelleting thermal cooling and fines screening station delivering cool, dust-free 3–4 mm poultry and rabbit pellets.',
    image: '/images/cases/case-06-sichuan-cooler.webp',
  },
  {
    id: 'cn-07',
    group: 'feed-mill',
    location: 'Gansu · Northwest China',
    badge: 'Twin-Mill Tower',
    title: 'Dual Water-Drop Mill & Mezzanine Mixing Tower',
    equipment: '2× FX-WD Water-Drop Mills · Bucket Elevator · FX-MP Mixer',
    summary: 'Dual-grinder mezzanine feed center pairing high-output teardrop hammer mills with rapid-cycle paddle mixing.',
    image: '/images/cases/case-07-gansu-mezzanine.webp',
  },
  {
    id: 'cn-08',
    group: 'ranch',
    location: 'Inner Mongolia · Dairy Belt',
    badge: '1,200-Head Dairy Ranch',
    title: 'Dual Stationary Vertical TMR Central Feeding Station',
    equipment: '2× FX-TV16 Vertical TMR Mixers · Load-Cell Weighing · Inclined Conveyors',
    summary: 'Twin 16 m³ vertical conical mixers fed directly by wheel loader inside an open-span ranch shed for twice-daily weighed rations.',
    image: '/images/cases/case-08-im-dual-tmr.webp',
  },
  {
    id: 'cn-09',
    group: 'ranch',
    location: 'Xinjiang · Northwest China',
    badge: '800-Head Beef Feedlot',
    title: 'Tractor-Towed 12 m³ PTO Vertical TMR Wagon',
    equipment: 'FX-TT12 PTO Vertical TMR Wagon · Digital Load-Cell Scale',
    summary: 'Tractor-towed conical TMR wagon blending outdoor bunker silage and baled hay across open-yard concrete feed bunks.',
    image: '/images/cases/case-09-xinjiang-towed.webp',
  },
  {
    id: 'cn-10',
    group: 'ranch',
    location: 'Heilongjiang · Northeast China',
    badge: 'Cold-Climate Dairy',
    title: 'Low-Clearance Mobile Horizontal TMR Barn Unit',
    equipment: 'FX-TH Wheeled Horizontal TMR · PLC Weighing Console',
    summary: 'Low-clearance wheeled horizontal mixer distributing uniform mixed ration cleanly along enclosed northern dairy alleys.',
    image: '/images/cases/case-10-hlj-dairy.webp',
  },
  {
    id: 'cn-11',
    group: 'ranch',
    location: 'Ningxia · Northwest China',
    badge: 'Sheep & Beef Co-op',
    title: 'Stationary Horizontal TMR With Hydraulic Side Gate',
    equipment: 'FX-TH08 Horizontal TMR · Hydraulic Side-Gate Discharge',
    summary: 'Stationary horizontal mixer discharging chopped straw and concentrate rations directly into loader buckets for multi-shed pens.',
    image: '/images/cases/case-11-ningxia-discharge.webp',
  },
  {
    id: 'cn-12',
    group: 'feed-mill',
    location: 'Shanxi · North China',
    badge: '3–5 t/h Field Erection',
    title: 'Modular Steel-Frame Feed Mill Tower Installation',
    equipment: 'Modular Steel Platform · Dual FX-SL Elevators · FX-WD & FX-MP',
    summary: 'Pre-assembled modular feed mill tower erected on site ahead of roof sheeting for fast turnkey commissioning.',
    image: '/images/cases/case-12-shanxi-tower.webp',
  },
  {
    id: 'cn-13',
    group: 'feed-mill',
    location: 'Anhui · East China',
    badge: 'Poultry Self-Mix Mill',
    title: '1–2 t/h Poultry Farm Pellet & Inclined Cooling Line',
    equipment: 'FX-PM Ring-Die Mill · Belt Conveyor · FX-CL Cooler · Console',
    summary: 'Ground-level self-mix pellet line linking pelleting, inclined cooling transfer and vibrating grading for layer and broiler farms.',
    image: '/images/cases/case-13-anhui-compact.webp',
  },
  {
    id: 'cn-14',
    group: 'ranch',
    location: 'Zhengzhou Plant · Direct Dispatch',
    badge: 'Fleet Shipment',
    title: 'Batch Five-Silo & Auger Fleet Factory Shipment',
    equipment: '5× FX-SL Conical Silos · Screw Augers · Stretch-Wrap Protection',
    summary: 'Five shrink-wrapped conical buffer silos and auger kits braced on factory transport for multi-site delivery.',
    image: '/images/cases/case-14-zz-dispatch-silos.webp',
  },
];

export function getRichSolution(slug: string) {
  return RICH_SOLUTIONS.find((s) => s.slug === slug);
}

export function getProjectCase(slug: string) {
  return PROJECT_CASES.find((c) => c.slug === slug);
}
