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
  seoTitle?: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  cover: string;
  tags: string[];
  recommendedProductSlug: string;
  relatedProductSlugs: string[];
  relatedSolution?: {
    href: string;
    kicker?: string;
    title: string;
    desc: string;
    ctaLabel?: string;
  };
  sections: NewsSection[];
}

export const NEWS_CATEGORIES: { key: NewsCategoryKey; label: string; desc: string }[] = [
  { key: 'guides', label: 'Buying Guides', desc: 'Practical sizing checklists, machine comparisons and voltage/power advice from Fodderax engineers.' },
  { key: 'company', label: 'Company News', desc: 'Container shipments, new model test runs, factory updates and exhibition announcements.' },
  { key: 'industry', label: 'Industry News', desc: 'Livestock feeding economics, silage preservation methods and modern farm feed trends.' },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'whole-bale-hay-tub-grinder-vs-straw-shredder',
    category: 'guides',
    categoryLabel: 'Buying Guides',
    title: 'Whole-Bale Hay Tub Grinder vs. Horizontal Straw Shredder: Cutting Labor on 500+ Head Feedlots',
    seoTitle: 'Hay Tub Grinder vs. Straw Shredder Guide | Fodderax',
    excerpt: 'Compare FX-TC whole-bale hay tub grinders (3–16 t/h) and FX-SR straw shredders (0.8–12 t/h) for 500+ head TMR yards, power grids & 40HQ loads.',
    date: '2026-12-29',
    readTime: '7 min read',
    author: 'Fodderax Engineering Team',
    cover: '/images/company/showroom-wide-shredder.webp',
    tags: [
      'hay tub grinder',
      'straw shredder vs tub grinder',
      'whole round bale hay chopper',
      'tmr feed mixer',
      'vertical tmr mixer',
    ],
    recommendedProductSlug: 'disc-chaff-cutter',
    relatedProductSlugs: [
      'disc-chaff-cutter',
      'straw-rubbing-shredder',
      'vertical-tmr-mixer',
      'trailed-tmr-mixer-wagon',
      'silage-round-baler-wrapper',
    ],
    relatedSolution: {
      href: '/solutions/ruminant-forage-tmr/',
      kicker: 'Cattle & Sheep Forage Solution',
      title: 'Cattle & Sheep Forage, TMR & Bedding Turnkey Line',
      desc: 'Pair FX-TC whole-bale hay tub grinders or FX-SR straw shredders with FX-RB silage balers and FX-TV/TT TMR mixers on 50 Hz or 60 Hz farms.',
      ctaLabel: 'Explore Forage & TMR Line →',
    },
    sections: [
      {
        id: 'forage-bottleneck-before-tmr',
        heading: '1. Where Forage Yards Actually Lose Time Before TMR Mixing',
        paragraphs: [
          'On cattle feedlots and dairy farms above 500 head in Saudi Arabia, Kazakhstan, and Uzbekistan, the feeding bottleneck usually starts at the hay stack rather than inside the TMR mixer. Breaking tightly compressed round or big square bales by hand takes three to five workers per shift. Worse, uncut dry stems slow down TMR blending and raise peak torque on mixer gearboxes.',
          'An FX-TC Rotary Tub Hay Cutter (Hay Tub Grinder) solves bale handling at the wheel-loader stage. The loader drops whole dry round or square bales straight into an open rotating top tub (Ø 2,000–3,000 mm, Industry Reference Value). As the tub turns slowly, bale weight presses hay onto an offset high-speed floor rotor, discharging 15–60 mm chopped forage up an inclined belt with zero manual bale breaking.',
          'An FX-SR Horizontal Straw Rubbing Shredder solves stem refusal on rigid dry maize stalks, wheat straw, or barley residue. Its steel chain-plate conveyor feeds loose stalks or opened bales past pre-chopping knives into toothed hammers against a textured rubbing liner, splitting stiff stems lengthwise into soft 1–5 cm filaments. Roughage intake lifts from roughly 65% to 95%+ while reducing film punctures on wrapped silage bales (Industry Reference Value).',
        ],
        bullets: [
          'Start with FX-TC when bales arrive intact and a wheel loader is on site: dropping whole bales eliminates 3–5 manual workers per shift on 500–1,200+ head yards.',
          'Start with FX-SR when feeding tough dry stalks to sheep/cattle or prepping wet silage before FX-RB baling: soft rubbed filaments reduce bunk sorting waste.',
        ],
      },
      {
        id: 'fx-tc-vs-fx-sr-specs',
        heading: '2. FX-TC vs. FX-SR Specification Comparison (Industry Reference Values)',
        paragraphs: [
          'Every throughput figure, motor rating, dimension, weight, and sea-container estimate below is an Industry Reference Value subject to final forage density, moisture level, and factory build confirmation.',
        ],
        table: {
          headers: [
            'Model (Industry Ref.)',
            'Feeding & Structure',
            'Hourly Capacity (Ref.)',
            'Output & Power (Ref.)',
            'Dimensions, Weight & Container (Ref.)',
          ],
          rows: [
            [
              'FX-TC200',
              'Loader-fed Ø 2,000 mm tub',
              '3.0–6.0 t/h (dry hay)',
              '15–50 mm · Main 30–37 kW + tub 2.2 + belt 1.5 kW',
              '3800×2150×2100 mm · 1,800–2,400 kg · 20GP: 1 / 40HQ: 3',
            ],
            [
              'FX-TC250',
              'Loader-fed Ø 2,500 mm tub',
              '5.0–10.0 t/h (dry hay)',
              '15–60 mm · Main 55–75 kW + tub 3 + belt 2.2 kW',
              '4600×2600×2350 mm · 2,800–3,800 kg · 40HQ: 1–2 (split tub)',
            ],
            [
              'FX-TC300',
              'Heavy Ø 3,000 mm tub',
              '10.0–16.0 t/h (dry hay)',
              '20–60 mm · Main 90–132 kW (or 160 HP diesel) + 4 kW',
              '5400×3100×2600 mm · 4,200–5,800 kg · 40OT or split 40HQ',
            ],
            [
              'FX-SR15',
              'Light-medium cut + rub',
              'Dry 0.8–1.2 / Wet 1.5–2.5 t/h',
              '1–5 cm fiber · 3–4.5 kW (or 8–10 HP diesel)',
              '1650×1100×1050 mm · 160–210 kg · 20GP: 18 / 40HQ: 42',
            ],
            [
              'FX-SR40',
              'Medium steel chain-plate',
              'Dry 1.8–2.5 / Wet 3.5–4.5 t/h',
              '1–5 cm fiber · 7.5 kW (or 15–18 HP diesel)',
              '2050×780×1050 mm · 280–360 kg · 20GP: 12 / 40HQ: 28',
            ],
            [
              'FX-SR60',
              'Heavy 3-stage chain-plate',
              'Dry 2.5–3.5 / Wet 5.0–7.0 t/h',
              '1–5 cm fiber · 11–15 kW + feed 2.2 kW',
              '3000×920×1150 mm · 650–980 kg · 20GP: 6 / 40HQ: 14',
            ],
            [
              'FX-SR100',
              'Heavy ranch 3-stage cut+rub',
              'Dry 4.5–6.0 / Wet 8.0–12.0 t/h',
              '1–5 cm fiber · 22 kW + feed 3 kW',
              '3600×980×1260 mm · 1,050–1,350 kg · 20GP: 3–4 / 40HQ: 8',
            ],
          ],
        },
        bullets: [
          'VFD tub overload protection on FX-TC: Specify a frequency-controlled tub drive that pauses or reverses briefly when dense bales spike main-motor amperage.',
          'Overload clutch and 65Mn hammers on FX-SR: Confirm steel chain-plate feeding with slip-clutch protection and thick 65Mn hammers (tungsten-carbide hardfacing available for sandy forage).',
        ],
      },
      {
        id: 'pairing-with-tmr-and-balers',
        heading: '3. Pairing Pre-Processing Capacity with TMR Mixers and Balers',
        paragraphs: [
          'Matching upstream forage capacity to mixer volume keeps daily feeding inside two crisp shifts. Although 12–20 m³ FX-TV stationary or FX-TT trailed vertical TMR mixers (serving 300–1,300 cattle in 15–25 minute cycles, Industry Reference Values) carry serrated auger knives capable of breaking loose bales, pre-cutting dry bales shortens mix cycles and lowers gearbox stress.',
          'On sheep feedlots or low-clearance barns running FX-TH horizontal TMR mixers (3–16 m³, 10–18 minute cycles, Industry Reference Values), long dry hay must be cut below 5–10 cm upstream, making FX-SR or FX-TC mandatory before mixing.',
        ],
        bullets: [
          '500–1,200+ head loader-equipped cattle yards: Pair FX-TC250 (5.0–10.0 t/h) or FX-TC300 (10.0–16.0 t/h) with twin-auger FX-TV16/20 stationary mixers (45–55 kW) and FX-FD delivery wagons, or FX-TT16/20 trailed PTO wagons (120–180 HP, Industry Reference Values). Review an 800-head yard running FX-TC250 + FX-TT12 in our Uzbekistan Beef Feedlot Case (/cases/uzbekistan-beef-forage/).',
          '150–500 head ranches, sheep farms, and silage hubs: Pair FX-SR60/100 with FX-TV08/12 or FX-TH08/12 mixers, or feed 1–3 cm rubbed stalks at 55%–68% moisture into FX-RB55/60/70 round baler-wrappers (3–11 t/h, Industry Reference Values).',
          'Alfalfa pellet mills: Ahead of an FX-PV vertical ring-die line (0.8–5.0 t/h), FX-TC200/250 or FX-SR40/60 breaks bales before an FX-WD hammer mill finishes fiber to ≤5–6 mm.',
        ],
      },
      {
        id: 'grids-starters-split-tub-shipping',
        heading: '4. 50/60 Hz Grids, Starter Cabinets & Split-Tub 40HQ Shipping',
        paragraphs: [
          'Heavy forage rotors draw high startup current and sit close to standard ISO sea-container door widths. Verifying grid frequency, motor starters, and split-flange tub packing before fabrication prevents port surcharges and motor overheating.',
        ],
        bullets: [
          '50 Hz vs. 60 Hz motors: Kazakhstan and Uzbekistan use 380–415 V / 50 Hz power, while Saudi Arabia uses native 380 V / 60 Hz windings (custom 60 Hz fabrication adds roughly 5–10 days, Industry Reference Value) to avoid +20% overspeed burnout. Motors ≥37 kW (FX-TC200/250/300) require star-delta or soft-starter panels.',
          'Diesel torque margin: Where grid power is absent, size diesel engines at electric motor kW × 1.5–1.8—such as 15–18 HP diesel on FX-SR40 or 160 HP diesel on FX-TC300 (Industry Reference Values).',
          'Split-tub 40HQ packing: Standard 40HQ containers measure 12,032 × 2,352 × 2,698 mm internally (2,585 mm door height, ≤26 t safe payload; 20GP: 5,898 × 2,352 × 2,393 mm, ≤21–24 t, Industry Reference Values). Because FX-TC250 (2,600 mm wide) and FX-TC300 (3,100 mm wide) exceed 2,352 mm, bolted two-half flange tubs and detachable conveyors allow standard 40HQ shipping without flat-rack surcharges.',
        ],
      },
      {
        id: 'faq-and-pre-quote-checklist',
        heading: '5. Buyer FAQ & Pre-Quote Checklist',
        paragraphs: [
          'Q: Can an FX-TC hay tub grinder process wet 60% moisture corn silage? FX-TC tubs are built primarily for dry hay, alfalfa, and straw bales; sticky high-moisture silage tends to plug fine bottom screens. For fresh green stalks or 55%–68% wet silage, specify an FX-SR straw rubbing shredder or FX-SC trailed high-throw silage chopper (5–18 t/h, Industry Reference Value).',
          'Q: Can we start with one standalone machine and expand into TMR later? Yes. Fodderax supplies every forage unit from MOQ 1 and matches discharge belt height to ground piles or future FX-TV/FX-TT mixer rims. Review export packing and spare-part support at /about/#support.',
          'Share these five site details with Fodderax engineers for a matched proposal:',
        ],
        bullets: [
          'Forage type and bale dimensions: Whole round bales (diameter/weight), big square bales, or loose dry/wet stalks.',
          'Target hourly output (t/h), moisture range, and required cut length (15–60 mm screen vs. 1–5 cm soft fiber).',
          'Downstream equipment height: Ground pile, FX-TV/TT/TH TMR mixer, FX-RB/SB baler, or FX-PV pellet line.',
          'Site power supply: 380–415 V / 50 Hz, 380 V / 60 Hz (Saudi Arabia), or off-grid diesel engine.',
          'Destination port or overland hub (Jeddah, Dammam, Khorgos/Almaty, Tashkent) and preference for split-tub 40HQ packing.',
        ],
      },
    ],
  },
  {
    slug: 'alfalfa-grass-pellet-vertical-ring-die-mill',
    category: 'guides',
    categoryLabel: 'Buying Guides',
    title: 'Alfalfa & High-Fiber Grass Pellet Production: Why Vertical Ring-Die Mills Avoid Bridging',
    seoTitle: 'Alfalfa Pellet Machine & Grass Line Guide | Fodderax',
    excerpt: 'Build an 0.8–5.0 t/h alfalfa & grass pellet line with FX-PV vertical ring-die mills: 12%–18% moisture, ≤5–6 mm grind, reversible dies & 40HQ loads.',
    date: '2026-12-22',
    readTime: '7 min read',
    author: 'Fodderax Engineering Team',
    cover: '/images/cases/case-07-gansu-mezzanine.webp',
    tags: [
      'alfalfa pellet machine',
      'vertical ring die pellet mill',
      'grass and straw pellet production line',
      'alfalfa pellet moisture 12-18%',
      'forage pellet die compression ratio',
    ],
    recommendedProductSlug: 'vertical-ring-die-pellet-mill',
    relatedProductSlugs: [
      'vertical-ring-die-pellet-mill',
      'water-drop-hammer-mill',
      'feed-belt-rotary-dryer',
      'straw-rubbing-shredder',
      'counterflow-pellet-cooler',
    ],
    relatedSolution: {
      href: '/solutions/alfalfa-grass-pellet-line/',
      kicker: 'Alfalfa & Grass Solution',
      title: '0.8–5 t/h Alfalfa, Hay & Straw Pellet Production Line',
      desc: 'Compare FX-PV450 to FX-PV850 vertical ring-die mills, FX-DRR rotary drum drying, and boiler-free 50/60 Hz setups with CAD layout support.',
      ctaLabel: 'Explore Alfalfa Pellet Line →',
    },
    sections: [
      {
        id: 'why-vertical-avoids-bridging',
        heading: '1. Why Pure Alfalfa & High-Fiber Grass Bridges Horizontal Mills',
        paragraphs: [
          'Forage exporters and ruminant ranches in Saudi Arabia, the UAE, and Central Asia often run into feeding stalls when they put pure ground alfalfa hay or wheat straw through a conventional horizontal pellet mill. Unlike dense maize-soybean poultry mash, ground roughage is light, springy, and low in bulk density.',
          'In a horizontal FX-PM ring-die pellet mill, a side-mounted screw feeder pushes meal horizontally into a spinning vertical die. That layout works efficiently for grain-concentrate rations carrying 20%–40% grass meal with 75–85 °C steam conditioning (0.2–0.4 MPa, 1:5–1:7 ruminant compression ratio, Industry Reference Value). Above 60%–100% pure forage fiber, however, fluffy meal compresses backward inside the horizontal chute, forms an air arch (bridging), and slips across the roller path.',
          'An FX-PV Vertical Ring-Die Pellet Mill reverses the geometry. Its dual-layer ring die sits horizontally and remains stationary while internal rollers revolve and ground grass drops straight downward by gravity. Centrifugal impeller paddles sweep lightweight fiber evenly into the compression zone without side-auger bridging, using natural die-hole friction heat to bind 12%–18% moisture forage without a steam boiler.',
        ],
        bullets: [
          'Reversible dual-layer alloy dies: Because the horizontal die is machined on both faces, operators flip the ring die over once the first side wears—cutting die replacement cost per ton across alfalfa, straw, or biomass shifts.',
          'Clean separation from compound feed lines: Keep FX-PM horizontal ring-die mills for 1–18 t/h grain-rich poultry and cattle feeds; specify FX-PV vertical ring-die mills whenever grass, alfalfa hay, or straw reaches 60%–100% of the formula.',
        ],
      },
      {
        id: 'fx-pv-model-matrix',
        heading: '2. FX-PV Model Specifications & 0.8–5.0 t/h Line Tiers',
        paragraphs: [
          'Selecting the right alfalfa pellet machine depends on hourly grass tonnage, raw fiber density, and shed ceiling height. Every throughput, motor power, dimension, weight, and container figure below is an Industry Reference Value subject to final raw-material testing and factory build confirmation.',
        ],
        table: {
          headers: [
            'Model (Industry Ref.)',
            'Ring Die & Pellet Ø',
            'Output: Grass / Sawdust (Ref.)',
            'Rollers & Main Motor (Ref.)',
            'Dimensions, Weight & Container (Ref.)',
          ],
          rows: [
            [
              'FX-PV450',
              'Ø 450 mm · Ø 6–10 mm',
              'Grass 0.8–1.4 t/h · Wood 0.6–1.0 t/h',
              '2–3 rollers · 55 kW (incl. lube/dust aux.)',
              '2300×1100×2100 mm · 3,800–4,600 kg · 20GP: 2 / 40HQ: 5',
            ],
            [
              'FX-PV560',
              'Ø 560 mm · Ø 6–10 mm',
              'Grass 1.5–2.2 t/h · Wood 1.0–1.8 t/h',
              '2–3 rollers · 90 / 110 / 132 kW',
              '2600×1300×2300 mm · 5,500–6,500 kg · 20GP: 2 / 40HQ: 4',
            ],
            [
              'FX-PV680',
              'Ø 680 mm · Ø 6–12 mm',
              'Grass 2.2–3.2 t/h · Wood 1.8–2.5 t/h',
              '3 rollers · 132 / 160 kW',
              '2900×1350×2650 mm · 8,000–9,500 kg · 20GP: 1 / 40HQ: 2–3',
            ],
            [
              'FX-PV850',
              'Ø 850 mm · Ø 6–12 mm',
              'Grass 3.5–5.0 t/h · Wood 2.5–4.0 t/h',
              '3–4 rollers · 220 / 250 kW',
              '3300×1450×3150 mm · 12,500–14,500 kg · 40OT / 40HQ top-kd: 1',
            ],
          ],
        },
        bullets: [
          '0.8–1.4 t/h Starter Alfalfa Line (Industry Ref.): Pairs FX-SR40 + FX-HM50/WD5640 + FX-PV450 (55 kW) + FX-CL15 + FX-BG50 at ~75–95 kW inside a ≥5.5 m shed, loading into 1× 40HQ container.',
          '1.5–2.2 t/h Commercial Grass Line (Industry Ref.): Pairs FX-SR60 (or FX-TC200) + FX-WD5640 + optional FX-DRR12 dryer + FX-MR1000 (for molasses) + FX-PV560 (90–132 kW) + FX-CL15/30 + FX-BG50 at ~160–210 kW inside a ≥6.0 m shed, loading into 2× 40HQ.',
          '2.5–5.0 t/h Industrial Forage & Biomass Plant (Industry Ref.): Pairs FX-TC250 + FX-WD6660/6680 + optional FX-DRR18 dryer + FX-PV680/PV850 (132–250 kW) + FX-CL30/60 + FX-DF + FX-BG50D at ~240–360 kW inside a ≥7.5–9.0 m shed (2–3× 40HQ). MOQ is 1 standalone machine across all models.',
        ],
      },
      {
        id: 'moisture-fiber-and-die-control',
        heading: '3. Moisture Window (12%–18%), ≤5–6 mm Grinding & Die Selection',
        paragraphs: [
          'Even the heaviest vertical ring-die gearbox cannot compensate for oversized stems or out-of-range moisture. Two upstream rules govern smooth extrusion: fiber length must be ground down to ≤5–6 mm, and incoming moisture must sit strictly inside 12%–18% (Industry Reference Values).',
          'Forage drier than 12% crumbles without binding; forage wetter than 18% flashes steam inside the die holes, causing cracked pellets and bag mold.',
        ],
        bullets: [
          'Two-stage bale breakdown (FX-SR / FX-TC + FX-WD): Break dry bales first with an FX-SR40/60 Straw Rubbing Shredder (1.8–3.5 t/h dry, 7.5–15 kW) or a loader-fed FX-TC200/250 Rotary Tub Hay Cutter (3.0–10.0 t/h dry bales, 30–75 kW main motor), then finish to ≤5–6 mm in an FX-WD5640/6660 Water-Drop Hammer Mill (2.5–10.0 t/h) or FX-HM50 Cyclone Hammer Mill (1.5–2.2 t/h, 5.0–8.0 mm grass screen, Industry Reference Values).',
          'When an FX-DRR Rotary Drum Dryer is needed: Fresh pasture or wet stalks at 40%–60% moisture require an FX-DRR12 (Ø 1.2 × 12 m, 1.5–3.0 t/h dry output, 15–22 kW) or FX-DRR18 (Ø 1.8 × 15 m, 3.5–6.0 t/h, 30–45 kW) biomass/gas rotary dryer to hit ~15% moisture (Industry Reference Values). Sun-cured desert alfalfa already testing 12%–16% skips drying; ultra-dry brittle hay can receive minor water or molasses misting in an FX-MR1000 mixer.',
          'Customizing die compression ratio by crop: Soft alfalfa leaves require lower die resistance than fibrous Rhodes grass, corn straw, or dense hardwood sawdust from an FX-WC crusher. Specify your exact crop mix so Fodderax supplies the matched Ø 6–12 mm aperture and compression ratio.',
          'Post-pellet cooling & bagging (FX-CL + FX-BG): Friction-formed pellets exit warm and must pass through an FX-CL15/30/60 Counterflow Pellet Cooler (8–12 min ambient airflow to ambient +3–5 °C and ≤12.5% moisture) before automated 10–50 kg weighing at ±0.2% accuracy on an FX-BG50 (240–360 bags/h) or FX-BG50D (450–650 bags/h, Industry Reference Values).',
        ],
      },
      {
        id: 'lubrication-50-60hz-shipping',
        heading: '4. Gearbox Lubrication, 50/60 Hz Power & 40HQ Export Packing',
        paragraphs: [
          'Running 55–250 kW vertical compression continuously in 40–45 °C Middle East summers or cold Central Asian sheds places sustained thermal load on roller bearings and bevel gearboxes. Confirming lubrication hardware, local motor frequency, and container clearances before fabrication prevents costly site delays.',
        ],
        bullets: [
          'Auto-grease & external gearbox oil cooling: Specify automatic timed grease injection for the main shaft and roller bearings alongside an external air- or water-cooled gearbox oil circulation pump to keep oil viscosity stable under full shift loads.',
          '50 Hz vs. 60 Hz motor customization: Central Asia, the UAE, and Africa generally run 380–415V / 50Hz three-phase power, whereas Saudi Arabia and the Philippines run 380V / 60Hz (custom 60 Hz motors add ~5–10 days fabrication, Industry Reference Value). Always include star-delta or soft-starter cabinets for 55–250 kW vertical drives.',
          '20GP / 40HQ clearances & spare dies: Standard 40HQ containers measure 12,032 × 2,352 × 2,698 mm internally with a 2,585 mm door height and ≤26 t safe payload (20GP: 5,898 × 2,352 × 2,393 mm, 2,280 mm door, ≤21–24 t, Industry Reference Values). FX-PV450/560/680 ship inside 40HQ containers (4–5, 4, and 2–3 units respectively), while the 3,150 mm tall FX-PV850 ships top-knocked-down or via 40OT. Pack spare reversible ring dies, roller shells, alloy hammers, and screens in the opening shipment.',
        ],
      },
      {
        id: 'alfalfa-pre-quote-checklist',
        heading: '5. Six Inputs to Confirm Before Requesting an Alfalfa Line Quote',
        paragraphs: [
          'Share these six operating details with Fodderax engineers so we can size your shredder, hammer mill, optional rotary dryer, FX-PV die compression, and 50/60 Hz starter cabinets accurately:',
        ],
        bullets: [
          'Primary forage feedstock and form (baled alfalfa, Rhodes grass, wheat/corn straw, or dual sawdust biomass) and whether bales arrive as large round/square bales or loose cut grass.',
          'Incoming raw moisture percentage (12%–16% sun-cured hay vs. 40%–60% fresh wet harvest requiring an FX-DRR rotary drum dryer).',
          'Target hourly output (0.8–5.0 t/h per FX-PV unit, or standalone MOQ 1 machine) and finished pellet diameter (Ø 6–12 mm).',
          'Upstream/downstream equipment already on site versus turnkey scope needed (including FX-MR molasses misting, FX-CL cooling, FX-DF dust collection, and FX-BG50 bagging).',
          'Local site electrical supply (380–415V/50Hz or 380V/60Hz) and existing shed footprint and clear roof height (≥5.5–9.0 m).',
          'Destination port or border crossing (such as Jeddah, Dammam, Jebel Ali, or Almaty via Khorgos) for FOB/CIF container planning and initial spare-die kits.',
        ],
      },
    ],
  },
  {
    slug: '1-5-tph-halal-poultry-cattle-feed-plant-indonesia',
    category: 'guides',
    categoryLabel: 'Buying Guides',
    title: 'Building a 1–5 t/h Halal Poultry & Cattle Feed Plant in Indonesia: 380V/50Hz, Grinding & Shipping',
    seoTitle: 'Halal Poultry Feed Plant Indonesia (1–5 t/h) | Fodderax',
    excerpt: 'Build a 1–5 t/h Halal poultry & cattle feed plant in Indonesia: 380V/50Hz motors, FX-WD/MP/PM specs, ≤12.5% cooling, SNI/LS docs & 40HQ shipping.',
    date: '2026-12-14',
    readTime: '7 min read',
    author: 'Fodderax Engineering Team',
    cover: '/images/cases/case-02-shandong-elevators.webp',
    tags: [
      'poultry feed plant indonesia',
      'halal animal feed production line',
      'indonesia feed pellet mill machine',
      'surabaya jakarta feed plant container',
      'sni ls feed machine export',
    ],
    recommendedProductSlug: 'ring-die-pellet-mill',
    relatedProductSlugs: [
      'ring-die-pellet-mill',
      'water-drop-hammer-mill',
      'twin-shaft-paddle-mixer',
      'counterflow-pellet-cooler',
      'automatic-bagging-scale',
    ],
    relatedSolution: {
      href: '/solutions/poultry-aquafeed-mill-indonesia/',
      kicker: 'Indonesia Feed Mill Solution',
      title: 'Halal Poultry Feed Pellet & Floating Aquafeed Plants for Indonesia',
      desc: 'Compare 0.3–5 t/h 380V/50Hz self-mix workshops, commercial FX-PM ring-die lines and Jakarta/Surabaya CIF shipping with SNI/LS export documents.',
      ctaLabel: 'Explore Indonesia Feed Setups →',
    },
    sections: [
      {
        id: 'halal-dedicated-architecture',
        heading: '1. Halal-Dedicated Line Design & Tropical Humidity Protection',
        paragraphs: [
          'Feed integrators, broiler and layer farms, and beef feedlots across Java, Sumatra, Kalimantan, and Sulawesi prioritize two non-negotiable standards when specifying imported feed machinery: dedicated Halal-clean production scope and reliable moisture control in tropical humidity.',
          'Every Fodderax production line is engineered exclusively around poultry (broiler, layer, duck), ruminant (beef cattle, dairy cattle, sheep, goat), and aquaculture species—preventing cross-sector contamination risks from the ground up. In coastal and rainy-season Indonesian sheds, mineral premixes and salt rapidly corrode mild steel while warm, uncooled pellets mold inside woven sacks within days. Combining 304 stainless steel contact chambers (FX-MR / FX-MP mixers and FX-PM conditioners) with FX-CL counterflow cooling protects pellet durability and shelf life.',
        ],
        bullets: [
          'Flexible entry scale with MOQ 1 unit: Farms can start with a compact 0.5–1.5 t/h layer mash workshop or 0.4–0.8 t/h boiler-free FX-PF flat-die starter line before expanding into a 1–5 t/h steam ring-die commercial plant (Industry Reference Value).',
          'Adding floating fish feed later: Because FX-PM ring-die pellet mills produce dense sinking feed, mills also serving tilapia or catfish farms can share upstream FX-WD grinding and branch into an FX-EX floating aquafeed extruder plus FX-DRB mesh-belt dryer (target ≤ 10% moisture, Industry Reference Value).',
          'See a compact Indonesian benchmark: Review how a 70 m² local barn handles a 2.5–3.0 t/h mash target with 1.0–2.0 t/h pelleting reference (FX-PM250, Ø 3.5 mm) in our Indonesia 3 t/h Poultry Feed Workshop Case (/cases/indonesia-poultry-feed-mill/).',
        ],
      },
      {
        id: 'indonesia-line-tiers',
        heading: '2. 0.4–5 t/h Indonesia Feed Line Tiers: Equipment, Power & Shed Height',
        paragraphs: [
          'Selecting between a single-floor self-mix workshop and a multi-shift steel-mezzanine commercial plant depends on daily tonnage, steam boiler availability, and shed eaves height. All hourly outputs, installed kW ratings, footprints, and container loads below are Industry Reference Values confirmed per raw formula density and factory build.',
        ],
        table: {
          headers: [
            'Plant Tier (Industry Ref.)',
            'Matched FX Equipment Package',
            'Installed Power (Ref.)',
            'Shed Size / Height (Ref.)',
            'Container Load (Ref.)',
          ],
          rows: [
            [
              '0.5–1.5 t/h Layer Mash Workshop',
              'FX-MS30C (opt.) · FX-HM50 Cyclone Grinder · FX-SLC Auger · FX-MR500 304 SS Mixer',
              '~22 kW (380V/50Hz)',
              '~30 m² single floor',
              '20GP: 2–3 complete sets',
            ],
            [
              '0.4–0.8 t/h Boiler-Free Pellet Line',
              'FX-HM40 Grinder · FX-MR250 304 SS Mixer · FX-PF260/300 Flat-Die Mill + Screen/Cooler',
              '~30 kW (no boiler)',
              '40–80 m² · 4–5 m eaves',
              '1× 20GP complete',
            ],
            [
              '1–2 t/h Entry Commercial Line',
              'FX-HM50 or FX-WD5640 · FX-MP500 or FX-MR1000 · FX-PM250 (22 kW) · FX-CL15 · FX-CR80S · FX-BG50',
              '~55–75 kW + ~80–120 kg/h steam',
              '≥ 5.0–6.0 m clear height',
              '1× 40HQ container',
            ],
            [
              '3–5 t/h Regional Feed Plant',
              'FX-WD6660 (55 kW) · FX-MP1000 (15 kW) · FX-PM320/350 (37–55 kW) · FX-CL30 · FX-CR50 · FX-CR80S · FX-DF36 · FX-BG50 + 0.5 t boiler',
              '~140–185 kW + 150–350 kg/h steam',
              '≥ 7.5–9.0 m clear height',
              '2× 40HQ containers',
            ],
          ],
        },
      },
      {
        id: 'grinding-mixing-pelleting-cooling',
        heading: '3. 380V/50Hz Power, Tropical Grinding, Mixing & ≤12.5% Pellet Cooling',
        paragraphs: [
          'Indonesia runs on 380V–415V / 50Hz three-phase industrial grids (with 220V / 50Hz single-phase available only on small units below 4 kW, Industry Reference Value). For rural feedlots facing voltage drops or unreliable grid connections, off-grid diesel drives are sized at motor kW × 1.5–1.8 for torque margin (for example, 18–22 HP diesel replacing an 11 kW electric rating, Industry Reference Value).',
          'Local Indonesian feed formulations rely heavily on whole maize, soybean meal, rice bran, palm kernel meal, and mineral premixes—ingredients that demand matched screen apertures, dust-free fine grinding, and disciplined post-pellet moisture removal.',
        ],
        bullets: [
          'Pre-cleaning & teardrop grinding (FX-SL63 + FX-WD vs. FX-HM): Commercial 1–5 t/h mills place an FX-SL63 drum pre-cleaner (10–30 t/h) and permanent magnetic separator (≥98% tramp-iron capture, Industry Reference Value) ahead of an FX-WD5640 (2.5–5.0 t/h, 30/37 kW) or FX-WD6660 (6.0–10.0 t/h, 55/75 kW) water-drop hammer mill. The teardrop chamber eliminates circular flow and delivers 25%–40% higher output per kW than ordinary round grinders when paired with negative-pressure FX-DF24/36 pulse dust collection (2,500–7,500 m³/h). Smaller farms select FX-HM40/50/60 cyclone hammer mills (0.8–3.5 t/h) using 1.5–2.0 mm screens for starter chicks, 3.5–5.0 mm for coarse layer grits, and 4.0–6.0 mm for beef cattle concentrates (Industry Reference Values).',
          'Corrosion-resistant mixing (FX-MP vs. FX-MR): Commercial lines use FX-MP500/1000 twin-shaft paddle mixers (0.5–1.0 m³, 250–600 kg/batch, 5.5–15 kW) to reach CV ≤ 5% homogeneity in 45–90 seconds with ≤0.1% bomb-bay discharge residue (Industry Reference Value). On-farm workshops prefer FX-MR500/1000 304 stainless horizontal ribbon mixers (1.0–2.0 m³, 500–1,000 kg/batch, 3–6 min, CV ≤ 7%) to prevent premix rust.',
          'Dual poultry & cattle pelleting on FX-PM250/320/350 (1.0–6.0 t/h): A 304 stainless conditioner treats mash at 75–85 °C with 0.2–0.4 MPa saturated steam (15%–17% moisture) before extrusion through vacuum-hardened 4Cr13 stainless ring dies (~800–1,500 t die life, Industry Reference Value). Keep spare dies by species: 1:6–1:8 compression ratio (Ø 2.0–4.0 mm) for broiler/layer feed and 1:5–1:7 (Ø 4.0–10.0 mm) for beef cattle rations containing 20%–40% grass meal (use vertical FX-PV mills if grass/alfalfa share reaches 60%–100%).',
          'Stopping rainy-season bag mold (FX-CL + FX-CR + FX-BG): Hot pellets exit FX-PM at 80–90 °C and 16%–17% moisture. An FX-CL15 (1.5–3.0 t/h, 5.5 kW total) or FX-CL30 (3.0–6.0 t/h, 9.7 kW total) counterflow cooler draws ambient air upward for 8–12 minutes, cooling pellets to ambient +3–5 °C and ≤12.5% moisture without surface cracking (Industry Reference Value). Pair an FX-CR50 twin-roll crumbler (2.0–4.0 t/h, 4–5.5 kW) to crack 3–4 mm pellets into 1.0–2.0 mm starter chick crumbles, grade fines on FX-CR80S (3.0–8.0 t/h), and stitch 10–50 kg sacks at ±0.2% accuracy on FX-BG50 (240–360 bags/h).',
        ],
      },
      {
        id: 'shipping-sni-ls-customs',
        heading: '4. Shipping to Jakarta & Surabaya: 40HQ Container Math & SNI / LS Docs',
        paragraphs: [
          'Regular container sailings connect Qingdao, Shanghai, and Lianyungang directly to Tanjung Priok (Jakarta) and Tanjung Perak (Surabaya), as well as feeder ports such as Belawan (Medan) and Makassar. Planning container geometry and import verification paperwork ahead of fabrication avoids port storage fees.',
          'Fodderax supports your licensed Indonesian importer or customs broker with itemized commercial invoices, HS-coded packing lists, 380V/50Hz rated machine nameplates, English engineering manuals, and serial-numbered factory test-run videos and reports—giving inspection agencies clear documentation when coordinating LS (Laporan Surveyor) pre-shipment verification or SNI compliance.',
        ],
        bullets: [
          'Standard container dimensions (Industry Reference Values): A 20GP holds 5,898 × 2,352 × 2,393 mm internally (2,280 mm door height, ~28 m³, ≤ 21–24 t safe payload)—enough for a complete 0.4–0.8 t/h boiler-free line or 6× FX-PM250 / 4× FX-PM320 / 6× FX-WD5640 standalone units. A 40HQ high-cube container holds 12,032 × 2,352 × 2,698 mm (2,585 mm door height, ~68 m³, ≤ 26 t payload), fitting a complete 1–2 t/h commercial line in 1× 40HQ or a 3–5 t/h steel-platform plant in 2× 40HQ.',
          'Tropical spares inside the first container: Pack 1–2 spare 4Cr13 ring dies (or flat dies), 2–3 roller shells per die, 1–2 sets of tungsten-carbide or 65Mn reversible hammers, 2/4/6 mm perforated screens, and spare FX-DF pulse filter bags alongside the machines.',
          'Pre-dispatch load verification: Every unit undergoes running inspection at our Zhengzhou test base, and motors ≥37 kW (such as FX-PM320/350 and FX-WD5640/6660) ship with star-delta or soft-starter cabinets matched to 380–415 V / 50 Hz.',
        ],
      },
      {
        id: 'indonesia-pre-quote-checklist',
        heading: '5. Six Inputs to Confirm Before Requesting an Indonesia Feed Mill Quote',
        paragraphs: [
          'Use these six details to plan your 380V/50Hz electrical system and 2D shed layout. For a quote, confirm the equipment configuration and quantity, then specify the FOB loading port or the CIF destination, such as Tanjung Priok or Surabaya.',
        ],
        bullets: [
          'Target capacity and operating model (0.5–1.5 t/h self-mix mash, 0.4–0.8 t/h boiler-free pellets, 1–2 t/h entry commercial, or 3–5 t/h steel-platform mill — MOQ 1 unit).',
          'Target animal mix (broiler/layer poultry, duck, beef cattle/sheep pellets, or optional FX-EX floating fish feed branch).',
          'Local ingredient list (whole maize, rice bran, soybean meal, palm kernel meal, chopped Napier grass or forage meal percentage).',
          'Available workshop footprint (m²) and clear roof/truss height (4–5 m vs. ≥5.0–9.0 m) plus steam boiler fuel choice (biomass, gas, diesel, or boiler-free).',
          'Site power confirmation (380V/50Hz 3-phase transformer capacity, 220V/50Hz for small units, or off-grid diesel).',
          'Destination Indonesian port (Tanjung Priok Jakarta, Tanjung Perak Surabaya, or Medan) and whether your import permit requires LS pre-shipment inspection.',
        ],
      },
    ],
  },
  {
    slug: 'specifying-380v-60hz-feed-tmr-machinery-saudi-arabia',
    category: 'guides',
    categoryLabel: 'Buying Guides',
    title: 'Specifying 380V / 60Hz Feed & TMR Machinery for Saudi Arabia (SABER, Motors & Heat Control)',
    seoTitle: '380V/60Hz Feed & TMR Machinery: Saudi Arabia | Fodderax',
    excerpt: 'Saudi 380V/60Hz feed & TMR buyer guide: native 60Hz motors, 45°C hydraulic oil cooling, FX-PM/FX-SB/FX-TV specs, 40HQ knockdown & SABER clearance.',
    date: '2026-12-09',
    readTime: '7 min read',
    author: 'Fodderax Engineering Team',
    cover: '/images/delivery/del-v2-03-tmr-trailer.webp',
    tags: [
      'feed machinery 380v 60hz saudi arabia',
      'cattle feed plant saudi arabia',
      '50hz vs 60hz motor pellet mill',
      'saber compliance agricultural machinery',
      'desert hydraulic oil cooling tmr',
    ],
    recommendedProductSlug: 'vertical-tmr-mixer',
    relatedProductSlugs: [
      'vertical-tmr-mixer',
      'trailed-tmr-mixer-wagon',
      'automatic-square-baler',
      'ring-die-pellet-mill',
      'vertical-ring-die-pellet-mill',
    ],
    relatedSolution: {
      href: '/solutions/cattle-tmr-feed-plant-saudi-arabia/',
      kicker: 'Saudi 60 Hz Solution',
      title: 'Cattle TMR, Silage Baling & Feed Plants Built for Saudi Arabia (380V/60Hz)',
      desc: 'Compare native 380V/60Hz FX-TV/TT/TH TMR mixers, FX-RB/SB balers and 1–5 t/h pellet lines with Jeddah/Dammam shipping & SABER document support.',
      ctaLabel: 'Explore Saudi 60 Hz Setup →',
    },
    sections: [
      {
        id: '50hz-vs-60hz-motors',
        heading: '1. 50 Hz vs. 60 Hz Industrial Power: Preventing Day-One Motor & Gearbox Failures',
        paragraphs: [
          'Dairy ranches, sheep and goat feedlots, camel ration centers, and commercial feed plants across Saudi Arabia operate on 60 Hz industrial power (220 V / 380 V / 440 V / 480 V, 60 Hz), whereas standard domestic machinery in China is built for 380 V / 50 Hz three-phase or 220 V / 50 Hz single-phase grids (units at 4 kW and above generally require three-phase power, Industry Reference Value).',
          'Connecting a standard 50 Hz induction motor to a Saudi 60 Hz substation raises synchronous shaft speed by roughly 20%. On high-torque equipment such as FX-PM ring-die pellet mills, FX-TV/TH TMR mixers, or FX-SB hydraulic balers, that 20% overspeed spikes amperage, accelerates gearbox oil heating, and risks rapid winding burnout. Always specify factory-wound 60 Hz motors (typically adding 5–10 days to fabrication, Industry Reference Value) paired with matching 60 Hz contactors and thermal relays.',
        ],
        bullets: [
          'High-kW motor starters: Motors at 37 kW and above (such as FX-PM320/350/420/508 pellet mills, FX-PV450–850 alfalfa pellet mills, and FX-TV16/20 TMR mixers) should ship with star-delta or soft-starter control cabinets wired for 380 V / 60 Hz.',
          'Remote off-grid ranch drives: Where grid power is unavailable, specify diesel engines or tractor PTO (540 rpm or 1000 rpm, 6-spline or 8-spline). While 1 kW equals ~1.36 HP mathematically, actual diesel sizing uses motor kW × 1.5–1.8 for torque headroom—for example, pairing an 11 kW electric rating with an 18–22 HP diesel engine (Industry Reference Value).',
          'Pre-dispatch 60 Hz testing: Confirm that motor amperage, phase sequence, and load-cell indicators (110/220 V or 12 V battery/tractor power on FX-TT trailed wagons) are bench-verified and recorded on video before crating.',
        ],
      },
      {
        id: 'saudi-60hz-equipment-matrix',
        heading: '2. Saudi 60 Hz Equipment Matrix: TMR Mixers, Balers & Feed Pellet Mills',
        paragraphs: [
          'Whether starting with a single forage baler or commissioning a 3–5 t/h commercial compound feed plant (MOQ is 1 unit across all Fodderax models), every machine must match Saudi voltage, ambient heat, and container geometry. All capacities, motor ratings, dimensions, weights, and container counts below are Industry Reference Values subject to final crop density and factory confirmation.',
        ],
        table: {
          headers: [
            'Model Series (Industry Ref.)',
            'Capacity / Herd Scale (Ref.)',
            '60 Hz Motor / Drive Spec (Ref.)',
            'Dimensions L×W×H & Weight (Ref.)',
            '20GP / 40HQ Container Load (Ref.)',
          ],
          rows: [
            [
              'FX-TV08 (Vertical TMR)',
              '8 m³ · 150–300 cattle or 1,000–1,500 sheep (2×/day)',
              '22–30 kW + 2.2 kW hyd. (380V/60Hz)',
              '4500×2100×2400 mm · 2,800–3,300 kg',
              '40HQ: 2 units (top ring removed)',
            ],
            [
              'FX-TV12 (Vertical TMR)',
              '12 m³ · 300–500 cattle (2×/day)',
              '30–37 kW + 2.2 kW hyd. (380V/60Hz)',
              '5500×2300×2600 mm · 4,200–4,800 kg',
              '40HQ: 1–2 units (knockdown legs/chute)',
            ],
            [
              'FX-TT12 (Trailed PTO TMR)',
              '12 m³ · 350–600 cattle',
              '90–115 HP Tractor PTO (540 rpm)',
              '6000×2350×2700 mm · 4,800–5,600 kg',
              '40HQ: 1 unit (wheels/ring removed)',
            ],
            [
              'FX-TH05 (Horiz. TMR)',
              '5 m³ · 80–150 cattle or 500–1,000 sheep',
              '18.5 kW (60Hz) or 50 HP PTO',
              '4000×2000×2100 mm · 2,200–2,800 kg',
              '20GP: 1 / 40HQ: 2–3 units',
            ],
            [
              'FX-RB55 / RB60 (Round Baler)',
              '3–6 t/h (45–65 bales/h · 45–100 kg)',
              '~7.2–9.4 kW (60Hz) or 15–20 HP diesel',
              '3600–3800×1450–1550×1580–1650 mm · 680–1,050 kg',
              '20GP: 2–3 / 40HQ: 6–8 units',
            ],
            [
              'FX-SB60 (60 t Square Baler)',
              '50–70 bales/h (35–50 kg hay / 70–95 kg silage)',
              '15–18.5 kW PLC hyd. (380V/60Hz)',
              '3800×1450×1650 mm · 1,800–2,300 kg',
              '20GP: 2 / 40HQ: 4–5 units',
            ],
            [
              'FX-SB80 (80 t Square Baler)',
              '65–85 bales/h (50–70 kg hay / 90–120 kg silage)',
              '22 kW + std. air-cooled oil radiator (60Hz)',
              '4300×1650×1800 mm · 2,600–3,200 kg',
              '20GP: 1 / 40HQ: 3 units',
            ],
            [
              'FX-PM250 / PM320 (Pellet Mill)',
              '1.0–4.0 t/h livestock pellets (Ø 2.0–10.0 mm)',
              '22–37 kW + 2.6–3.7 kW aux. (60Hz) + steam',
              '1850–2150×850–950×1650–1850 mm · 1,000–2,100 kg',
              '20GP: 4–6 / 40HQ: 10–14 units',
            ],
            [
              'FX-PV560 (Alfalfa Pellet Mill)',
              '1.5–2.2 t/h pure grass/alfalfa (12%–18% moist.)',
              '90 / 110 / 132 kW (380V/60Hz) + lube cooling',
              '2600×1300×2300 mm · 5,500–6,500 kg',
              '20GP: 2 / 40HQ: 4 units',
            ],
          ],
        },
      },
      {
        id: 'desert-heat-and-wear-control',
        heading: '3. Desert Heat Control (40–45 °C+): Hydraulic Oil Cooling & Heavy Wear Specs',
        paragraphs: [
          'Ambient temperatures in Riyadh, Al-Kharj, Qassim, and Dammam routinely exceed 40–45 °C during summer feeding and hay baling shifts. Equipment engineered only for temperate climates often suffers hydraulic thermal tripping, bearing seizure, and rapid UV degradation.',
        ],
        bullets: [
          'Air-cooled hydraulic oil radiators on balers (FX-SB): Compressing dry alfalfa hay or rubbed straw at 40–80 tons of hydraulic thrust to 260–400 kg/m³ density (Industry Reference Value) generates continuous pump heat. FX-SB80 (80 t, 22 kW) ships with an air-cooled hydraulic oil radiator as standard; for Saudi ranches ordering FX-SB40 or FX-SB60, Fodderax strongly recommends adding the air-cooled radiator option to prevent afternoon shutdowns.',
          'Vertical alfalfa pellet gearbox cooling (FX-PV): Pressing 60%–100% pure dry alfalfa or Rhodes grass requires a vertical FX-PV ring-die mill (FX-PV450 to FX-PV850, 0.8–5.0 t/h, Industry Reference Value) to avoid horizontal hopper bridging. Because vertical mills run at high friction heat without steam, confirm automatic timed grease lubrication plus an external gearbox oil air/water cooling circulation pump.',
          'Horizontal ring-die cooling & boiler sizing (FX-PM): Commercial FX-PM lines pair 304 stainless steam conditioning (75–85 °C, 0.2–0.4 MPa saturated steam at ~80–350 kg/h across FX-PM250–350, Industry Reference Value) with vacuum-hardened 4Cr13 stainless ring dies (~800–1,500 t service life) and an optional external gearbox oil-cooling pump. Follow immediately with an FX-CL counterflow cooler so pellets drop to ambient +3–5 °C and ≤12.5% moisture.',
          'Thickened TMR steel & UV silage film (FX-TV/TT/TH & FX-RB): Specify 14–20 mm floor plates, 8–10 mm tub walls, and 12–16 mm manganese steel auger blades (Industry Reference Value), plus 304 stainless tub liners on FX-TH mixers handling acidic silage. For outdoor round silage bales, wrap 4–6 layers of 250 mm × 1800 m UV-stabilized stretch film (~50–65 FX-RB55 bales per roll, Industry Reference Value) to resist intense desert sunlight.',
        ],
      },
      {
        id: 'saber-and-40hq-shipping',
        heading: '4. SABER Clearance Paperwork & 40HQ Container Loading for Jeddah / Dammam',
        paragraphs: [
          'Beyond machine hardware, smooth Saudi customs clearance and ocean container sizing determine how quickly equipment reaches your farm.',
          'Ask your Saudi importer or customs broker which documents are needed for SABER. Confirm the machine description, invoice, packing list and nameplate details before preparing any Product Certificate of Conformity (PCoC) or Shipment Certificate of Conformity (SCoC) application.',
        ],
        bullets: [
          'Check 40HQ door height (2,585 mm) before shipping TMRs: Standard 40HQ containers measure 12,032 × 2,352 × 2,698 mm internally with a 2,585 mm door height (~68 m³, ≤ 26 t safe payload, while 20GP units hold 5,898 × 2,352 × 2,393 mm / 2,280 mm door / ≤ 21–24 t, Industry Reference Values). FX-TV08/12 and FX-TT08/12 wagons ship inside 40HQ containers once wheels, top spill rings, legs, and side conveyors are unbolted; larger 16–20 m³ twin-auger FX-TV16/20 or FX-TT16/20 units ship knocked down or via 40OT/40FR open-top/flat-rack containers.',
          'Commercial feed plant container & shed sizing: As Industry Reference Values, a 1–2 t/h feed pellet line (~55–75 kW installed, ≥ 5.0–6.0 m shed height) loads into 1× 40HQ; a 3–5 t/h plant (~140–185 kW, ≥ 7.5–9.0 m shed height) loads into 2× 40HQ; and a 1–2 t/h alfalfa grass pellet line (FX-SR60 + FX-WD5640 + FX-DRR12 + FX-PV560, ~160–210 kW, ≥ 6.0 m shed height) takes 2× 40HQ.',
          'Stock desert wear parts inside the opening container: Load 1–2 spare sets of serrated TMR auger knives, load-cell cables, FX-RB 250 mm UV stretch-film rolls, FX-PM 4Cr13 ring dies and roller shells, and FX-WD/HM tungsten-carbide hammers alongside the machines to avoid air-courier downtime.',
        ],
      },
      {
        id: 'saudi-pre-quote-checklist',
        heading: '5. Six Engineering Inputs Before Requesting a Saudi 60 Hz Quote',
        paragraphs: [
          'These six details help us plan the 60 Hz electrical system and container loading. To request a quote, confirm the configuration and quantity and name the FOB loading port or CIF destination, such as Jeddah or Dammam.',
        ],
        bullets: [
          'Target operation (single forage/TMR machine, baling station, or 1–5 t/h commercial poultry/ruminant/alfalfa pellet plant — MOQ is 1 unit).',
          'Livestock profile and scale (dairy cows, beef cattle, sheep, goats, or camels, or hourly pellet tonnage).',
          'Local site electrical supply (380 V / 60 Hz 3-phase, 440 V / 60 Hz, 220 V / 60 Hz single-phase for small units, or tractor PTO / off-grid diesel).',
          'Primary roughage or grain feedstock (dry alfalfa hay, Rhodes grass, wheat straw, wet corn silage, or maize-soybean concentrate).',
          'Barn dimensions (feed-alley width and door clearance for FX-TV/TT/TH, or workshop length, width, and eaves height for pellet plants).',
          'Destination Saudi port (Jeddah Islamic Port or King Abdulaziz Port Dammam) and preferred initial spare-part or UV stretch-film kit.',
        ],
      },
    ],
  },
  {
    slug: 'silage-round-baler-wrapper-vs-hydraulic-square-baler',
    category: 'guides',
    categoryLabel: 'Buying Guides',
    title: 'Silage Round Baler-Wrapper (FX-RB) vs. Hydraulic Square Baler (FX-SB): Storage & Transport Math',
    seoTitle: 'Silage Baler & Wrapper vs. Square Baler Guide | Fodderax',
    excerpt: 'Compare FX-RB silage round baler-wrappers (45–260 kg) vs. FX-SB hydraulic square balers (40–80 t): film sealing, 40HQ bale loads & storage math.',
    date: '2026-12-07',
    readTime: '7 min read',
    author: 'Fodderax Engineering Team',
    cover: '/images/company/showroom-arch-v2.webp',
    tags: [
      'silage baler and wrapper vs square baler',
      'hydraulic square hay baler',
      '40hq container bale load',
      'FX-RB round baler',
      'FX-SB square baler',
    ],
    recommendedProductSlug: 'silage-round-baler-wrapper',
    relatedProductSlugs: [
      'silage-round-baler-wrapper',
      'automatic-square-baler',
      'straw-rubbing-shredder',
      'trailed-silage-chopper',
      'silage-pit-unloader',
    ],
    relatedSolution: {
      href: '/solutions/ruminant-forage-tmr/',
      kicker: 'Forage & Silage Solutions',
      title: 'Cattle & Sheep Forage, TMR & Bedding Turnkey Solutions',
      desc: 'Pair FX-SR straw rubbing shredders with FX-RB round baler-wrappers or FX-SB hydraulic square balers for 50/60 Hz electric or off-grid diesel hubs.',
      ctaLabel: 'Explore Forage & Baling Lineup →',
    },
    sections: [
      {
        id: 'round-vs-square-engineering',
        heading: '1. FX-RB Round Baler-Wrapper vs. FX-SB Hydraulic Square Baler: Core Differences',
        paragraphs: [
          'Commercial forage stations and scale cattle or sheep ranches across Saudi Arabia, Kazakhstan, and South Africa face the same decision before harvest season: invest in an integrated round silage baler and wrapper, or buy a horizontal hydraulic square baler. Both compress chopped forage into dense handling units, yet they solve very different storage and freight economics.',
          'An FX-RB Silage Round Baler & Wrapper packs 55%–68% moisture chopped corn stalks, alfalfa or pasture grass inside a ribbed steel roller chamber, ties with twine or forage net, and wraps 2–6 layers of UV stretch film in one sequence for pit-free outdoor anaerobic fermentation lasting 12–24 months (up to 2–3 years under sound film sealing, Industry Reference Value). An FX-SB Automatic Hydraulic Square Baler uses 40–80 tons of horizontal cylinder thrust to press dry hay, rubbed straw or bagged corn silage to 260–400 kg/m³ compaction density (Industry Reference Value) into flat-sided rectangular bales built for tight warehouse stacking and commercial truck or container shipping.',
        ],
        table: {
          headers: [
            'Comparison Criterion',
            'FX-RB Round Baler & Wrapper (Industry Ref.)',
            'FX-SB Hydraulic Square Baler (Industry Ref.)',
          ],
          rows: [
            [
              'Compression Mechanics',
              'Ribbed steel roller chamber + twin-belt rotary wrapper',
              'Horizontal twin/triple hydraulic cylinder chamber (40–80 t thrust)',
            ],
            [
              'Hourly Output Rate',
              '35–65 bales/h (3–11 t/h across FX-RB55–RB70)',
              '40–85 bales/h (25–120 kg/bale across FX-SB40–SB80)',
            ],
            [
              'Best-Fit Feedstock',
              'High-moisture 55%–68% chopped corn silage, Napier grass & fresh alfalfa',
              'Dry alfalfa hay, rubbed corn/wheat straw & bagged wet silage for resale',
            ],
            [
              'Sealing & Tying Method',
              'Auto twine or net bind + 2–6 layers of 250 mm × 1800 m UV stretch film',
              'Pre-mounted plastic silage bags or automatic twine/wire rectangular strapping',
            ],
            [
              'Storage & Freight Edge',
              'Zero concrete bunker needed; individual outdoor airtight fermentation',
              'Minimal gap stacking on flatbeds, barns & 40HQ containers for commercial resale',
            ],
            [
              'Power & Grid Options',
              '7.2–18 kW (50/60 Hz) or 15–20 HP diesel (FX-RB55/60)',
              '7.5–22 kW 380–415V 3-phase (50/60 Hz); FX-SB80 adds air-cooled oil radiator',
            ],
          ],
        },
      },
      {
        id: 'model-matrix-specs',
        heading: '2. Full FX-RB & FX-SB Model Matrix: Output, Power & Machine Shipping',
        paragraphs: [
          'Sizing your baler depends on hourly shredder feeding rate, desired single-bale handling weight (manual carry vs. loader forks), and destination sea-freight container volume. All bale weights, outputs, kW/HP power ratings, dimensions, and machine container loads below are Industry Reference Values subject to final crop moisture and factory confirmation.',
        ],
        table: {
          headers: [
            'Model (Industry Ref.)',
            'Bale Size & Single-Bale Weight',
            'Hourly Output (Ref.)',
            'Power / Hydraulic Drive (Ref.)',
            'Machine Size, Weight & Container (Ref.)',
          ],
          rows: [
            [
              'FX-RB55 (Round)',
              'Ø 550 × 520 mm · 45–85 kg',
              '50–65 bales/h (3–5 t/h)',
              '5.5+1.1+0.55 kW (~7.2 kW) or 15–18 HP diesel',
              '3600×1450×1580 mm · 680–850 kg · 20GP: 3 / 40HQ: 7–8',
            ],
            [
              'FX-RB60 (Round)',
              'Ø 600 × 520 mm · 60–100 kg',
              '45–60 bales/h (4–6 t/h)',
              '7.5+1.1+0.75 kW (~9.4 kW) or 20 HP diesel',
              '3800×1550×1650 mm · 850–1,050 kg · 20GP: 2–3 / 40HQ: 6',
            ],
            [
              'FX-RB70 (Round)',
              'Ø 700 × 700 mm · 180–260 kg',
              '35–50 bales/h (7–11 t/h)',
              '11–15 kW + 3 kW aux. (~14–18 kW total)',
              '4500×1900×2000 mm · 1,350–1,800 kg · 20GP: 1–2 / 40HQ: 3–4',
            ],
            [
              'FX-SB40 (40 t Square)',
              '700×450×350 mm · Hay 25–35 / Silage 50–65 kg',
              '40–55 bales/h',
              '7.5–11 kW 3-phase (50/60 Hz)',
              '3200×1250×1500 mm · 1,100–1,400 kg · 20GP: 3 / 40HQ: 7',
            ],
            [
              'FX-SB60 (60 t Square)',
              '800×500×400 mm · Hay 35–50 / Silage 70–95 kg',
              '50–70 bales/h',
              '15–18.5 kW PLC hydraulic (50/60 Hz)',
              '3800×1450×1650 mm · 1,800–2,300 kg · 20GP: 2 / 40HQ: 4–5',
            ],
            [
              'FX-SB80 (80 t Square)',
              '850×550×450 mm · Hay 50–70 / Silage 90–120 kg',
              '65–85 bales/h',
              '22 kW + air-cooled hydraulic oil radiator',
              '4300×1650×1800 mm · 2,600–3,200 kg · 20GP: 1 / 40HQ: 3',
            ],
          ],
        },
      },
      {
        id: 'storage-and-40hq-bale-math',
        heading: '3. Storage Footprint & 40HQ Container Bale-Load Math',
        paragraphs: [
          'Understanding commercial silage bale shipping and yard stacking math starts with container geometry. Standard 40HQ high-cube containers measure 12,032 × 2,352 × 2,698 mm internally with a 2,585 mm door opening (~68 m³ volume) and a typical ≤ 26 ton safe payload ceiling, while 20GP boxes hold 5,898 × 2,352 × 2,393 mm (~28 m³, ≤ 21–24 tons, Industry Reference Values).',
          'Because a circular cross-section fills only π/4 (78.5%) of its enclosing square footprint, stacked round bales inherently leave roughly 21.5% interstitial air gap before pallet spacing — whereas flat-faced FX-SB square bales stack tight to walls and decks. How that translates into actual truck or 40HQ container loads depends sharply on whether you ship dry hay or wet silage:',
        ],
        bullets: [
          'Commercial dry hay & straw haulage (FX-SB advantage): On lightweight dry alfalfa hay or rubbed straw, truckers cube out before weighing out. Using theoretical geometric packing inside 40HQ dimensions (2,585 mm door height, before ~5%–15% pallet/dunnage allowance), FX-SB40 bales (0.110 m³, 25–35 kg dry) stack up to ~595 bales (~65.6 m³, ~14.9–20.8 t), FX-SB60 bales (0.160 m³, 35–50 kg dry) pack up to ~360 bales (~57.6 m³, ~12.6–18.0 t), and FX-SB80 bales (0.210 m³, 50–70 kg dry) reach ~280 bales (~58.9 m³, ~14.0–19.6 t, Industry Reference Values).',
          'High-moisture wet silage freight (weight-limited): At 55%–68% moisture, both round and square bales hit the ~26 t 40HQ payload cap before filling all 68 m³. For example, 75–85 kg FX-RB55 round bales reach 26 tons at ~305–345 bales (versus ~336 upright grid slots), while heavy 90–120 kg wet FX-SB80 silage blocks cap around ~216–288 bales under 26 tons (Industry Reference Values).',
          'Outdoor pitless preservation safety (FX-RB advantage): When storing wet silage outdoors on a dairy or beef ranch rather than trucking daily, FX-RB wins on spoilage protection. Each 250 mm × 1800 m UV stretch-film roll wraps roughly 50–65 FX-RB55 bales (Industry Reference Value): use 2–3 film layers for 2–4 months feeding, 4 layers for 6–12 months ranch storage, or 6 layers for 12–24+ months harsh sun/multi-handling — avoiding corner-tear risks common when forklift-stacking bagged square silage.',
          'Handling weight by farm labor vs. machinery: FX-RB55 (45–85 kg) and FX-SB40 (25–65 kg) allow two-person manual roll/carry on small farms, whereas FX-RB70 (180–260 kg) and FX-SB80 (50–120 kg) require tractor bale spears or pallet forks.',
        ],
      },
      {
        id: 'upstream-shredding-power-cooling',
        heading: '4. Upstream Straw Rubbing, 50/60 Hz Power & Desert Hydraulic Cooling',
        paragraphs: [
          'Baler throughput and film integrity depend heavily on upstream forage preparation and matching motor/cooling specs to local ranch conditions.',
        ],
        bullets: [
          'Always rub or chop stalks to 1–3 cm first (FX-SR / FX-SC): Feeding unshredded stiff maize stalks creates air pockets inside bales and pierces stretch film or silage bags from within. Pairing an FX-SR Straw Rubbing Shredder (FX-SR40 at 3.5–4.5 t/h wet / 1.8–2.5 t/h dry, FX-SR60 at 5.0–7.0 t/h wet, or FX-SR100 at 8.0–12.0 t/h wet, Industry Reference Value) splits hard nodes into soft filaments that pack denser; FX-SB hoppers can mount directly under an FX-SR discharge chute for continuous one-pass baling. Large harvest crews cutting green whole maize use an FX-SC Trailed Silage Chopper (5.0–18.0 t/h).',
          'Chamber rollers, pneumatic vs. electric actuation & net/twine flexibility (FX-RB): Confirm reinforced anti-rust steel baling rollers with external bearing housings rather than thin aluminum rollers so acidic silage effluent does not corrode bearings. Verify whether the baling chamber opens electrically or pneumatically (and whether an air compressor is included), and confirm dual twine/forage-net compatibility plus one-touch 2/4/6 layer PLC control.',
          '50 Hz vs. 60 Hz motors & off-grid diesel (Saudi vs. South Africa / Kazakhstan): South Africa and Kazakhstan use 380–415V/50Hz power (or off-grid 15–20 HP diesel builds on FX-RB55/60 equipped with auxiliary alternator/generator power for wrapper motors). Saudi Arabia runs 380V/60Hz: never run 50Hz motors on 60Hz grids (20% overspeed overheats windings); specify factory 60Hz motors (+5–10 days fabrication, Industry Reference Value).',
          'Air-cooled hydraulic oil radiators for hot climates (FX-SB): Continuous 60–80 ton ram cycling in 40–45 °C Saudi or African summers overheats uncooled oil tanks quickly. FX-SB80 includes an air-cooled hydraulic oil radiator as standard, and Fodderax recommends adding oil cooling on FX-SB40/60 units destined for hot regions.',
        ],
      },
      {
        id: 'pre-quote-checklist',
        heading: '5. Six Inputs to Confirm Before Requesting a Factory Baler Quote',
        paragraphs: [
          'Share these six operating details with Fodderax engineers so we can match exact machine throughput, upstream shredder coupling, voltage, and spare-consumable packing inside your container:',
        ],
        bullets: [
          'Primary crop and moisture range (55%–68% wet corn/Napier silage for anaerobic fermentation vs. dry alfalfa hay or wheat/rice straw).',
          'Operating model (on-farm outdoor ranch storage vs. commercial bagged forage resale hauled by truck or 40HQ container).',
          'Target hourly tonnage (3–11 t/h on FX-RB55/60/70 vs. 40–85 bales/h on FX-SB40/60/80) and existing loader or manual handling capacity.',
          'Upstream preparation status (whether you already run a chopper/shredder or need a matched FX-SR40/60/100 or FX-SC chopper coupled to the hopper).',
          'Site power and ambient climate (380–415V/50Hz, 380V/60Hz for Saudi Arabia, or off-grid diesel, plus summer temperatures for hydraulic oil cooling).',
          'Destination port (such as Jeddah, Dammam, Durban or Almaty via Khorgos) and opening consumable order (250 mm × 1800 m UV stretch-film rolls, forage net/twine, hydraulic seals and alloy shredder blades).',
        ],
      },
    ],
  },
  {
    slug: 'cattle-sheep-tmr-feed-mixer-sizing-guide',
    category: 'guides',
    categoryLabel: 'Buying Guides',
    title: 'How to Size a Cattle & Sheep TMR Feed Mixer (3–20 m³) by Herd Count and Alley Width',
    seoTitle: 'Cattle & Sheep TMR Mixer Sizing Guide (3–20 m³) | Fodderax',
    excerpt: 'Calculate the right 3–20 m³ vertical, trailed PTO or horizontal TMR feed mixer by cow/sheep count, barn alley width, kW/HP power, and 40HQ shipping.',
    date: '2026-12-07',
    readTime: '7 min read',
    author: 'Fodderax Engineering Team',
    cover: '/images/cases/case-09-xinjiang-towed.webp',
    tags: [
      'tmr feed mixer sizing guide',
      '5 m3 vs 12 m3 tmr mixer',
      'FX-TV vertical TMR',
      'FX-TT trailed TMR',
      'FX-TH horizontal TMR',
    ],
    recommendedProductSlug: 'vertical-tmr-mixer',
    relatedProductSlugs: [
      'vertical-tmr-mixer',
      'trailed-tmr-mixer-wagon',
      'horizontal-tmr-mixer',
      'feed-delivery-dispenser',
      'silage-pit-unloader',
    ],
    relatedSolution: {
      href: '/solutions/tmr-feed-mixer-manufacturer/',
      kicker: 'Factory TMR Lineup',
      title: 'TMR Feed Mixer Manufacturer — Vertical, Trailed PTO & Horizontal (3–20 m³)',
      desc: 'Compare 15 FX-TV, FX-TT and FX-TH models side by side with 50/60 Hz electric or tractor PTO specs and 40HQ knockdown quotes.',
      ctaLabel: 'Compare 3–20 m³ TMR Models →',
    },
    sections: [
      {
        id: 'tmr-volume-math',
        heading: '1. Core TMR Sizing Math: Fill Factor, Bulk Density & Herd Count',
        paragraphs: [
          'Buying a Total Mixed Ration (TMR) mixer purely by brochure cubic volume often leads to overflow during hay folding or slow two-hour feeding shifts. Engineers size chamber volume from three practical inputs: as-fed daily ration weight per head, feeding cycles per day, and usable fill percentage.',
          'Because silage, long hay and concentrates swell while folding upward in a vertical auger or counter-rotating in horizontal augers, only 80%–85% of rated tub volume is usable mixing space. Across typical corn silage, hay and grain formulas, mixed TMR bulk density averages roughly 350–450 kg/m³ (higher near 420–450 kg/m³ for wet silage rations, lighter around 320–360 kg/m³ for high-straw dry sheep rations, Industry Reference Value).',
        ],
        bullets: [
          'Working batch formula (Industry Reference Value): Required Tub Volume (m³) = [Herd Count × As-Fed Daily Intake (kg/head/day) ÷ Feedings per Day] ÷ [Bulk Density (~380–420 kg/m³) × 0.85 Fill Factor].',
          'Dairy cow reference example (200 cows, 2 feedings/day): At ~22–28 kg as-fed ration per cow per day (or ~4.4–5.6 tons/day total across two feedings = 2.2–2.8 tons/batch), dividing by ~380 kg/m³ × 0.85 gives roughly 6.8–8.7 m³ — making an FX-TV08 or FX-TT08 (8 m³) ideal for single-batch-per-feeding convenience, or FX-TV12 (12 m³) if high-producing lactating rations reach 40+ kg/cow/day.',
          'Sheep & goat ranch reference example (1,000 head, 2 feedings/day): At ~3.0–4.0 kg as-fed ration per ewe/lamb daily (~1.5–2.0 tons per feeding across drier ~330–360 kg/m³ straw-silage mixes), the 5.0–7.0 m³ usable load points directly to an FX-TH05 (5 m³) running two quick 12-minute batches or an FX-TH08 (8 m³) single batch.',
          'Scale-up rule without oversized motors: Medium ranches can size a 12 m³ tub for one batch per feeding, or run two back-to-back batches per feeding on an 8 m³ mixer when keeping transformer demand or tractor PTO horsepower lower.',
        ],
      },
      {
        id: 'full-model-matrix',
        heading: '2. 3–20 m³ Fodderax TMR Lineup: Capacity, Power, Size & Shipping Specs',
        paragraphs: [
          'The table below summarizes all 15 Fodderax TMR configurations across stationary vertical (FX-TV), tractor-trailed PTO vertical (FX-TT) and low-clearance horizontal (FX-TH) series. All herd ranges (counted at two feedings per day), motor kW, PTO horsepower, overall dimensions, weights and container estimates are Industry Reference Values.',
        ],
        table: {
          headers: [
            'Model Series (Industry Ref.)',
            'Tub & Augers',
            'Drive Power (Ref.)',
            'Herd Scale (2×/Day, Ref.)',
            'Dimensions L×W×H & 40HQ Load (Ref.)',
          ],
          rows: [
            [
              'FX-TH03 (Horizontal)',
              '3 m³ · 2–3 Horiz. Augers',
              '11–15 kW Electric',
              '40–80 cattle / 300–500 sheep',
              '3200×1700×1800 mm · 1,400–1,800 kg · 40HQ: 3–4',
            ],
            [
              'FX-TH05 (Horizontal)',
              '5 m³ · 3 Horiz. Augers',
              '18.5 kW or 50 HP PTO',
              '80–150 cattle / 500–1,000 sheep',
              '4000×2000×2100 mm · 2,200–2,800 kg · 40HQ: 2–3',
            ],
            [
              'FX-TH08 (Horizontal)',
              '8 m³ · 3 Horiz. Augers',
              '30 kW or 75 HP PTO',
              '150–300 cattle / 1,000–2,000 sheep',
              '4800×2200×2300 mm · 3,500–4,200 kg · 40HQ: 2',
            ],
            [
              'FX-TH12 (Horizontal)',
              '12 m³ · 3 Horiz. Augers',
              '37–45 kW or 100 HP PTO',
              '300–500 cattle / 2,000–3,500 sheep',
              '5800×2300×2500 mm · 5,000–6,000 kg · 40HQ: 1–2',
            ],
            [
              'FX-TH16 (Horizontal)',
              '16 m³ · 3 Horiz. Augers',
              '55 kW or 130 HP PTO',
              '500–800 cattle',
              '6500×2400×2700 mm · 7,000–8,200 kg · 40HQ* / 40OT',
            ],
            [
              'FX-TV05 (Stationary Vert.)',
              '5 m³ · Single Vertical',
              '15–18.5 + 1.5 kW Hyd.',
              '80–150 cattle / 500–800 sheep',
              '3900×1850×2200 mm · 1,600–2,000 kg · 40HQ: 3',
            ],
            [
              'FX-TV08 (Stationary Vert.)',
              '8 m³ · Single Vertical',
              '22–30 + 2.2 kW Hyd.',
              '150–300 cattle / 1,000–1,500 sheep',
              '4500×2100×2400 mm · 2,800–3,300 kg · 40HQ: 2*',
            ],
            [
              'FX-TV12 (Stationary Vert.)',
              '12 m³ · Single / Twin Vert.',
              '30–37 + 2.2 kW Hyd.',
              '300–500 cattle',
              '5500×2300×2600 mm · 4,200–4,800 kg · 40HQ: 1–2*',
            ],
            [
              'FX-TV16 (Stationary Vert.)',
              '16 m³ · Twin Vertical',
              '45 kW or 2×22 kW',
              '500–800 cattle',
              '6200×2400×2800 mm · 5,800–6,500 kg · 40HQ* / 40OT',
            ],
            [
              'FX-TV20 (Stationary Vert.)',
              '20 m³ · Twin Vertical',
              '55 kW or 2×30 kW',
              '800–1,200 cattle',
              '6800×2500×3000 mm · 7,500–8,500 kg · 40OT / 40FR',
            ],
            [
              'FX-TT05 (Trailed PTO)',
              '5 m³ · Single Vertical',
              '45–60 HP PTO (540 rpm)',
              '80–150 cattle',
              '4200×1900×2300 mm · 1,800–2,300 kg · 40HQ: 2*',
            ],
            [
              'FX-TT08 (Trailed PTO)',
              '8 m³ · Single Vertical',
              '65–85 HP PTO (540 rpm)',
              '150–350 cattle',
              '5000×2200×2500 mm · 3,200–3,900 kg · 40HQ: 2*',
            ],
            [
              'FX-TT12 (Trailed PTO)',
              '12 m³ · Single / Twin Vert.',
              '90–115 HP PTO (540 rpm)',
              '350–600 cattle',
              '6000×2350×2700 mm · 4,800–5,600 kg · 40HQ: 1*',
            ],
            [
              'FX-TT16 (Trailed PTO)',
              '16 m³ · Twin Vertical',
              '120–145 HP PTO',
              '600–900 cattle',
              '6800×2450×2900 mm · 6,200–7,200 kg · 40OT / 40FR',
            ],
            [
              'FX-TT20 (Trailed PTO)',
              '20 m³ · Twin Vertical',
              '150–180 HP PTO',
              '900–1,300 cattle',
              '7500×2500×3100 mm · 8,000–9,500 kg · 40OT / 40FR',
            ],
          ],
        },
      },
      {
        id: 'alley-width-and-drive',
        heading: '3. Barn Alley Width, Door Height & Stationary vs. Trailed Economics',
        paragraphs: [
          'Two barns with identical cattle counts often need completely different TMR layouts once aisle widths, eaves clearance and existing tractors are measured on site.',
        ],
        bullets: [
          'Wide feedlot alleys (≥ 3.2 m) with an existing 45–180 HP tractor: An FX-TT Trailed PTO TMR Mixer Wagon eliminates separate delivery carts — one operator mixes inside the feed yard, drives directly along bunk rows and dispenses smoothly via hydraulic side belt. Older tractors lacking dual hydraulic spools can specify an onboard independent hydraulic power pack.',
          'Narrow alleys (1.6–2.4 m) or high fuel costs: Pulling a heavy PTO wagon with a 100 HP tractor twice daily consumes substantial diesel. Pairing a stationary electric FX-TV (or FX-TH) mixer at the feed room with a narrow FX-FD Feed Delivery Dispenser (FX-FD15E at 1,150 mm wide for ≥ 1.6 m sheep alleys, FX-FD30E/30D at 1,500–1,550 mm for ≥ 2.0–2.1 m cattle alleys, or FX-FD50D at 1,750 mm for ≥ 2.4 m alleys, Industry Reference Value) typically trims daily ration energy cost by 40%+ while keeping barn air clean.',
          'Low barn doors & sheep rations: Triple-auger FX-TH Horizontal Mixers sit roughly 40–60 cm lower than vertical tubs of matching volume (just 1,800–2,300 mm tall on 3–8 m³ units, Industry Reference Value) and finish 10–15 minute mixing cycles with finer particle uniformity tailored to sheep and goats. Avoid dropping unshredded round hay bales straight into horizontal augers — pre-chop forage under 5–10 cm first.',
          'Whole hay bale compatibility: Vertical FX-TV12/16/20 and FX-TT12/16/20 mixers run serrated alloy auger blades and adjustable counter-knives (18–25 rpm auger speed, Industry Reference Value) capable of cutting whole hay bales while preserving 2–5 cm rumen fiber. Adding pre-wet silage first lowers initial knife torque.',
        ],
      },
      {
        id: 'silage-prep-power-shipping',
        heading: '4. Upstream Prep, 50/60 Hz Grid Specs & 40HQ Container Knockdown',
        paragraphs: [
          'High-performing TMR centers avoid bottlenecks both ahead of the mixer and at the destination port.',
        ],
        bullets: [
          'Protect trench silage quality (FX-SU): Wheel-loader buckets tear jagged pockets into compacted corn silage bunkers, letting oxygen penetrate and causing 8%–15% secondary fermentation spoilage. Milling a clean pit face with an FX-SU Silage Pit Unloader / Defacer (FX-SU35E to FX-SU60D, 3.5–6.0 m milling height, 3–12 t/h, Industry Reference Value) feeds looser, fresher silage directly into the TMR tub.',
          'Pre-shredding dense hay bales (FX-TC / FX-SR): Ranches breaking 5–16 t/h of whole round or big square alfalfa/hay bales can drop bales directly by loader into an FX-TC200/250/300 Rotary Tub Hay Grinder (Ø 2,000–3,000 mm tub, Industry Reference Value) or feed softer straw through an FX-SR40/60/100 Straw Rubbing Shredder.',
          'Verify 50 Hz vs. 60 Hz power grids: Standard domestic units use 380V/50Hz three-phase motors, whereas Saudi Arabia, the Philippines and parts of the Americas run 380–440V/60Hz. Never run a 50 Hz electric mixer on 60 Hz power (the 20% overspeed raises amperage and gearbox heat); specify factory 60 Hz motor windings (typically +5–10 days fabrication, Industry Reference Value) plus air-cooled hydraulic radiators for desert summers.',
          'Check 40HQ container door clearance (2,585 mm) [*]: Standard 40HQ high-cube containers hold 12,032 × 2,352 × 2,698 mm internally with a 2,585 mm door opening (Industry Reference Value). Models marked with an asterisk (*) such as FX-TV08/12 and FX-TT08/12 ship cleanly inside 40HQ boxes when wheels, top spill-protection rings, ladders and side conveyors are unbolted and braced for quick bolt-on reassembly on arrival.',
        ],
      },
      {
        id: 'pre-quote-checklist',
        heading: '5. Six Inputs to Confirm Before Ordering Your TMR Mixer',
        paragraphs: [
          'Before locking tub size, drive configuration and container loading space with Fodderax engineers, confirm these six ranch parameters:',
        ],
        bullets: [
          'Animal group & head count (lactating dairy cows, finishing beef steers, or sheep/goats) plus target daily ration weight per head.',
          'Planned daily feeding frequency (1×, 2× or 3×/day) and preferred mixing batches per shift.',
          'Primary roughage form (trench corn silage, wrapped round bales, dry alfalfa square bales or chopped straw — and whether bales need an FX-TC pre-grinder).',
          'Smallest barn door height, aisle width (1.6 m vs. 2.1 m vs. ≥ 3.2 m) and existing tractor PTO horsepower / spool count if choosing FX-TT.',
          'Local electric grid specification (e.g., 380–415V/50Hz vs. 380–440V/60Hz) and load-cell indicator language/power needs (110/220V or 12V tractor/battery).',
          'Destination port (such as Jeddah, Dammam, Almaty via Khorgos, Tashkent or Durban) to plan 20GP/40HQ knockdown crating plus spare knife & sensor kits.',
        ],
      },
    ],
  },
  {
    slug: 'ring-die-vs-flat-die-feed-pellet-mill',
    category: 'guides',
    categoryLabel: 'Buying Guides',
    title: 'Ring-Die vs. Flat-Die Feed Pellet Mill: Which Machine Fits Your Capacity and Budget?',
    seoTitle: 'Ring-Die vs. Flat-Die Feed Pellet Mill Guide | Fodderax',
    excerpt: 'Compare FX-PF boiler-free flat-die (90–1,100 kg/h) vs. FX-PM steam ring-die (1.0–18.0 t/h) feed pellet mills: power, die wear, and upgrade thresholds.',
    date: '2026-12-07',
    readTime: '7 min read',
    author: 'Fodderax Engineering Team',
    cover: '/images/cases/case-03-hebei-compact.webp',
    tags: [
      'ring die vs flat die pellet mill',
      'poultry feed pellet machine',
      'boiler free flat die',
      'FX-PM ring die',
      'FX-PF flat die',
    ],
    recommendedProductSlug: 'ring-die-pellet-mill',
    relatedProductSlugs: [
      'ring-die-pellet-mill',
      'flat-die-pellet-mill',
      'vertical-ring-die-pellet-mill',
      'hammer-mill-grinder',
      'counterflow-pellet-cooler',
    ],
    relatedSolution: {
      href: '/solutions/on-farm-poultry-feed/',
      kicker: 'Farm & Upgrade Solutions',
      title: 'Poultry & On-Farm Self-Mix Feed Workshops (0.3–3 t/h)',
      desc: 'Compare boiler-free FX-PF self-mix workshops and commercial FX-PM steam ring-die upgrade paths with 50/60 Hz motor customization.',
      ctaLabel: 'Explore Poultry & Mill Solutions →',
    },
    sections: [
      {
        id: 'side-by-side-comparison',
        heading: '1. Ring-Die (FX-PM) vs. Flat-Die (FX-PF): Engineering & Cost Comparison',
        paragraphs: [
          'Choosing between a ring-die vs. flat-die pellet mill is the most common crossroad for poultry farms, cattle and sheep ranches, and emerging regional feed suppliers across Indonesia, Southeast Asia, and Africa. While both machines extrude ground mash into uniform cylindrical pellets, they differ sharply in conditioning heat, hourly output ceiling, wear-part longevity, and supporting utilities.',
          'A boiler-free FX-PF Flat-Die Feed Pellet Mill presses 13%–16% moisture mash between rollers and a horizontal perforated steel disc, relying on 60–75 °C roller-die friction heat (Industry Reference Value) to bind pellets immediately on farm. A commercial FX-PM Ring-Die Feed Pellet Mill feeds mash through a 304 stainless steel steam conditioner (75–85 °C, 15%–17% moisture, Industry Reference Value) before hard-tooth gears drive a vertical ring die for continuous high-tonnage production.',
        ],
        table: {
          headers: [
            'Comparison Criterion',
            'FX-PF Flat-Die Feed Pellet Mill (Industry Reference Value)',
            'FX-PM Ring-Die Feed Pellet Mill (Industry Reference Value)',
          ],
          rows: [
            [
              'Pellet Output Range',
              '90–1,100 kg/h across FX-PF150 to FX-PF400',
              '1.0–18.0 t/h across FX-PM250 to FX-PM508',
            ],
            [
              'Steam Boiler Need',
              'Boiler-free; natural 60–75 °C friction cook',
              'Requires 0.2–0.4 MPa saturated steam (80–950 kg/h)',
            ],
            [
              'Drive & Utility Options',
              '220V single-phase, 380V 3-phase, diesel (8–36 HP) or PTO',
              '380–415V 3-phase (50/60 Hz) hard-tooth gear direct drive',
            ],
            [
              'Pellet Diameter Range',
              'Ø 2.5–10.0 mm (reversible double-sided alloy die)',
              'Ø 2.0–12.0 mm (vacuum-hardened 4Cr13 stainless ring die)',
            ],
            [
              'Relative Capital & Die Cost',
              'Main unit typically 1/5 to 1/8 of ring-die machine cost; low entry capex',
              'Higher upfront line capex; ~800–1,500 t die life lowers per-ton wear cost',
            ],
            [
              'Best-Fit Operation',
              'On-farm self-mix sheds (5,000–20,000 birds, sheep, rabbits)',
              'Commercial feed mills & 60,000+ bird bases selling bagged pellets',
            ],
          ],
        },
      },
      {
        id: 'model-capacity-tables',
        heading: '2. Model-by-Model Capacity, Motor Power & Shipping Reference Specs',
        paragraphs: [
          'Matching hourly output to daily feed demand prevents underpowered bottlenecks and unnecessary standby kW load. The specifications below cover all standard Fodderax flat-die and ring-die models. All capacity, motor power, dimension, weight, steam, and container figures are Industry Reference Values subject to final formula density and target die hole size.',
        ],
        table: {
          headers: [
            'Model (Industry Ref.)',
            'Die Diameter & Pellet Size',
            'Feed Output (Ref.)',
            'Main Power / Drive (Ref.)',
            'Dimensions & 20GP/40HQ (Ref.)',
          ],
          rows: [
            [
              'FX-PF150 (Flat-Die)',
              'Ø 150 mm · Ø 2.5–6.0 mm',
              '90–150 kg/h',
              '4.0–4.5 kW (220V/380V) or 8 HP diesel',
              '800×380×780 mm · 100–130 kg · 20GP: 80+',
            ],
            [
              'FX-PF200 (Flat-Die)',
              'Ø 200 mm · Ø 2.5–8.0 mm',
              '200–300 kg/h',
              '7.5 kW (380V) or 12–15 HP diesel / PTO',
              '1050×480×960 mm · 190–240 kg · 40HQ: 90',
            ],
            [
              'FX-PF260 (Flat-Die)',
              'Ø 260 mm · Ø 3.0–8.0 mm',
              '400–550 kg/h',
              '15 kW (380V) or 24–28 HP diesel / PTO',
              '1250×560×1120 mm · 340–420 kg · 40HQ: 55',
            ],
            [
              'FX-PF300 (Flat-Die)',
              'Ø 300 mm · Ø 3.0–8.0 mm',
              '600–800 kg/h',
              '22 kW (380V) or 32–36 HP diesel',
              '1380×620×1180 mm · 460–560 kg · 40HQ: 42',
            ],
            [
              'FX-PF400 (Flat-Die)',
              'Ø 400 mm · Ø 3.0–10.0 mm',
              '800–1,100 kg/h',
              '30 kW (380V 3-phase)',
              '1620×720×1350 mm · 680–820 kg · 40HQ: 28',
            ],
            [
              'FX-PM250 (Ring-Die)',
              'Ø 250 mm · Ø 2.0–8.0 mm',
              '1.0–2.0 t/h',
              '22 kW (+ 1.1 kW feeder + 1.5 kW cond.)',
              '1850×850×1650 mm · 1,000–1,250 kg · 40HQ: 14',
            ],
            [
              'FX-PM320 (Ring-Die)',
              'Ø 320 mm · Ø 2.0–10.0 mm',
              '2.5–4.0 t/h',
              '37 kW (+ 1.5 kW feeder + 2.2 kW cond.)',
              '2150×950×1850 mm · 1,750–2,100 kg · 40HQ: 10',
            ],
            [
              'FX-PM350 (Ring-Die)',
              'Ø 350 mm · Ø 2.0–10.0 mm',
              '4.0–6.0 t/h',
              '55 kW (+ 1.5 kW feeder + 3–4 kW cond.)',
              '2350×1050×1950 mm · 2,500–2,900 kg · 40HQ: 8',
            ],
            [
              'FX-PM420 (Ring-Die)',
              'Ø 420 mm · Ø 2.5–12.0 mm',
              '8.0–12.0 t/h',
              '90–110 kW (+ 2.2 kW + 5.5–7.5 kW cond.)',
              '2850×1150×2150 mm · 4,000–4,600 kg · 40HQ: 5',
            ],
            [
              'FX-PM508 (Ring-Die)',
              'Ø 508 mm · Ø 2.5–12.0 mm',
              '13.0–18.0 t/h',
              '132–160 kW (+ 3 kW + 7.5–11 kW cond.)',
              '3250×1350×2450 mm · 5,400–6,200 kg · 40HQ: 3',
            ],
          ],
        },
      },
      {
        id: 'boiler-free-vs-steam',
        heading: '3. Steam Conditioning vs. Boiler-Free Operation: Moisture & Die Life',
        paragraphs: [
          'Pellet hardness, starch digestibility, and storage shelf life depend heavily on how heat and moisture are introduced prior to extrusion. Understanding these mechanics prevents clogged dies on day one and bagged feed spoilage in humid climates.',
        ],
        bullets: [
          'Flat-die mechanics (FX-PF): Rotating-die models offer strong value for clean maize-soybean poultry mash, while rotating-roller models (FX-PF260 and larger) deliver stronger torque when blending 30%+ grass powder. Heat-treated reversible flat dies can be flipped when one face wears, halving die replacement cost per ton. Pre-ground mash moisture should sit between 13% and 16% (Industry Reference Value).',
          'Ring-die steam conditioning (FX-PM): Saturated steam (0.2–0.4 MPa; ~80–120 kg/h for FX-PM250 up to ~150–350 kg/h for FX-PM320/350, Industry Reference Value) softens mash in a 304 stainless conditioner at 75–85 °C and 15%–17% moisture. Starch gelatinizes cleanly, die lubrication improves, and vacuum-hardened 4Cr13 stainless ring dies typically deliver 800–1,500 tons of service life alongside 2–3 replacement roller shell sets.',
          'Post-pellet cooling discipline: Because ring-die pellets leave the chamber at 80–90 °C and 16%–17% moisture, pairing FX-PM with an FX-CL Counterflow Pellet Cooler (FX-CL15 for 1.5–3.0 t/h or FX-CL30 for 3.0–6.0 t/h, Industry Reference Value) cools pellets over 8–12 minutes to ambient +3–5 °C and ≤12.5% moisture so bagged feed never molds.',
          'High-fiber forage exception: Standard horizontal FX-PM mills handle grain-concentrate rations with up to 20%–40% grass meal. When processing 60%–100% pure alfalfa, straw, or forage meal, specify an FX-PV Vertical Ring-Die Pellet Mill (FX-PV450 to FX-PV850, 0.8–5.0 t/h grass output at 12%–18% moisture, Industry Reference Value) so vertical gravity feeding eliminates hopper bridging.',
        ],
      },
      {
        id: 'when-to-upgrade',
        heading: '4. When to Start With Flat-Die vs. When to Upgrade to Ring-Die',
        paragraphs: [
          'Overbuying a steam ring-die plant for a small flock ties up capital and leaves boiler capacity idle, while pushing a flat-die machine past 1 t/h for commercial distribution accelerates roller wear and lowers pellet durability.',
        ],
        bullets: [
          'Choose FX-PF Flat-Die when: daily output stays below 3–5 tons across a single shift (5,000–20,000 broilers, ducks, rabbits or smallholder sheep), your shed lacks steam utilities or reliable three-phase power (FX-PF150 supports 220V single-phase; FX-PF200/260/300 support diesel or PTO), or you switch small die sizes frequently across starter and grower batches.',
          'Starter flat-die workshop pairing: Combining an FX-HM40 Cyclone Hammer Mill, FX-MR250 304 Stainless Ribbon Mixer, and FX-PF260/300 Flat-Die Pellet Mill forms a 0.4–0.8 t/h boiler-free line at roughly 30 kW total power that ships inside 1× 20GP container (Industry Reference Value).',
          'Upgrade to FX-PM Ring-Die when: output crosses 1.0 t/h or 8+ tons/day, you distribute bagged poultry or ruminant pellets through dealers where low fines and smooth glossy finishes protect brand pricing, or you manufacture high-water-stability sinking fish feed requiring 1:10–1:14 die compression ratios (vs. 1:6–1:8 for poultry and 1:5–1:7 for cattle/sheep, Industry Reference Value).',
          'Commercial ring-die line pairing: Pair FX-PM250/320/350 with an FX-WD Water-Drop Hammer Mill, FX-MP Twin-Shaft Paddle Mixer (CV ≤ 5% in 45–90 seconds), FX-CL Counterflow Cooler, FX-CR80S Grading Sieve, and FX-BG50 Quantitative Bagger.',
        ],
      },
      {
        id: 'pre-quote-checklist',
        heading: '5. Five Details to Confirm Before Requesting a Factory Quote',
        paragraphs: [
          'Before comparing poultry feed pellet machine options or locking container space, share these five operating parameters with Fodderax engineers so we can match exact die compression ratios, motor windings, and spare-part kits:',
        ],
        bullets: [
          'Target hourly output (90–1,100 kg/h on FX-PF vs. 1.0–18.0 t/h on FX-PM) and planned operating hours per day.',
          'Raw formula ingredients and fiber share (maize-soybean poultry mash, cattle/sheep ration with 20%–40% grass meal, or 60%+ pure forage).',
          'Target animal species and pellet diameter (Ø 2.0–4.0 mm poultry pellets or Ø 4.0–10.0 mm ruminant pellets).',
          'Site power supply and frequency (e.g., 380–415V/50Hz for Indonesia, Vietnam, and Africa vs. 380V/60Hz for Saudi Arabia and the Philippines, or off-grid diesel/PTO) plus steam boiler availability.',
          'Destination seaport (such as Tanjung Priok, Surabaya, Mombasa, Lagos, or Jeddah) for 20GP/40HQ container loading and CIF freight planning.',
        ],
      },
    ],
  },
  {
    slug: '1-5-tph-feed-pellet-line-equipment-power-shed-height',
    category: 'guides',
    categoryLabel: 'Buying Guides',
    title: '1–5 t/h Animal Feed Pellet Production Line: Equipment List, Power & Shed Height Guide',
    seoTitle: '1–5 t/h Animal Feed Pellet Line Sizing Guide | Fodderax',
    excerpt: 'Complete 1–5 t/h animal feed pellet line sizing: FX-WD, FX-MP & FX-PM equipment list, 55–185 kW power, shed height and 40HQ shipping reference values.',
    date: '2026-12-06',
    readTime: '7 min read',
    author: 'Fodderax Engineering Team',
    cover: '/images/solutions/aux-line-panorama-v2.webp',
    tags: [
      'animal feed pellet production line',
      '1-5 tph feed mill',
      'FX-PM ring die',
      'feed plant layout',
      'buying guide',
    ],
    recommendedProductSlug: 'ring-die-pellet-mill',
    relatedProductSlugs: [
      'ring-die-pellet-mill',
      'water-drop-hammer-mill',
      'twin-shaft-paddle-mixer',
      'counterflow-pellet-cooler',
      'automatic-bagging-scale',
    ],
    relatedSolution: {
      href: '/solutions/1-5-tph-feed-pellet-production-line/',
      kicker: 'Turnkey Solution Page',
      title: '1–5 t/h Complete Animal Feed Pellet Production Line',
      desc: 'Compare 1–2 t/h, 2–3 t/h and 3–5 t/h commercial line tiers, 50/60 Hz motor options and request a free 2D shed layout & CIF quote.',
      ctaLabel: 'View 1–5 t/h Line Specs →',
    },
    sections: [
      {
        id: 'tier-equipment-matrix',
        heading: '1. Complete Equipment List, Power & Shed Height by Capacity Tier',
        paragraphs: [
          'Whether you are launching a regional commercial feed plant or scaling up farm-gate pellet sales for broilers, layers, beef cattle or sheep, sizing a 1–5 t/h animal feed pellet production line comes down to matching throughput across every link—not just oversizing the pelletizer alone.',
          'The table below summarizes three standard Fodderax commercial tiers from 1 to 5 t/h. All throughput, total installed power, ceiling clearance and container figures are Industry Reference Values subject to final confirmation against your raw formula bulk density, target die diameter (Ø 2.0–8.0 mm) and building geometry.',
        ],
        table: {
          headers: [
            'Line Tier (Industry Reference Value)',
            'Matched Fodderax Equipment List',
            'Installed Power (Ref.)',
            'Shed Clear Height (Ref.)',
            'Shipping Volume (Ref.)',
          ],
          rows: [
            [
              '1–2 t/h Entry Commercial Line',
              'FX-HM50 or FX-WD5640 Grinder · FX-MP500 or FX-MR1000 Mixer · FX-PM250 Pellet Mill (22 kW) · FX-CL15 Cooler · FX-CR80S Grading Sieve · FX-BG50 Bagger',
              '~55–75 kW',
              '≥ 5.0–6.0 m',
              '1× 40HQ',
            ],
            [
              '2–3 t/h Regional Feed Line',
              'FX-WD5640 / FX-WD6660 Grinder · FX-MP1000 Paddle Mixer · FX-PM320 Pellet Mill (37 kW) · FX-CL30 Cooler · FX-CR50/80S · FX-DF24/36 · FX-BG50 Bagger',
              '~95–135 kW',
              '≥ 6.5–7.5 m',
              '1–2× 40HQ',
            ],
            [
              '3–5 t/h Commercial Feed Plant',
              'FX-WD6660 Grinder (55 kW) · FX-MP1000 Mixer (15 kW) · FX-PM320/350 Pellet Mill (37–55 kW) · FX-CL30 Cooler · FX-CR50 Crumbler · FX-CR80S · FX-DF36 · FX-BG50 + 0.5 t/h Boiler',
              '~140–185 kW',
              '≥ 7.5–9.0 m',
              '2× 40HQ',
            ],
          ],
        },
        bullets: [
          'Starting smaller than 1 t/h or testing one machine first? Smaller poultry and livestock farms can begin with a 0.3–1.0 t/h boiler-free workshop built around FX-HM grinding, FX-MR mixing and an FX-PF Flat-Die Feed Pellet Mill (90–1,100 kg/h, Industry Reference Value) and scale up later.',
        ],
      },
      {
        id: 'six-core-stages',
        heading: '2. Inside the Six Process Stages of a Commercial Pellet Mill Line',
        paragraphs: [
          'Every reliable 1–5 t/h plant follows six connected stages so grain particle size, moisture, conditioning temperature and post-pellet hardness stay stable across continuous multi-hour shifts.',
        ],
        bullets: [
          '1. Pre-Cleaning & Iron Removal (FX-SL63): rotary drum sifting and permanent magnets remove stones, cobs, bag strings and ≥98% tramp iron before high-speed grinding.',
          '2. Teardrop Fine Grinding (FX-WD5640 / FX-WD6660): water-drop hammer chamber eliminates material circulation for 2.5–10.0 t/h throughput (Industry Reference Value), matching fine screen apertures for poultry mash or coarser grind for ruminant feed.',
          '3. Rapid High-Uniformity Mixing (FX-MP500 / FX-MP1000): counter-rotating twin-shaft paddles blend 250–600 kg batches (Industry Reference Value) to CV ≤ 5% homogeneity in 45–90 seconds, discharging via full-length bomb-bay doors to cut cross-formula residue.',
          '4. Steam Conditioning & Pelletizing (FX-PM250 / FX-PM320 / FX-PM350): 304 stainless steel conditioner cooks mash at 75–85 °C to gelatinize starch before hardened ring dies extrude Ø 2.0–10.0 mm pellets (Industry Reference Value). For formulas containing 60–100% pure alfalfa or grass meal, route conditioning into an FX-PV Vertical Ring-Die Pellet Mill to prevent feed-chute bridging; for floating tilapia or catfish feed, pair grinding and mixing with an FX-EX extruder.',
          '5. Counterflow Cooling & Crumbling/Grading (FX-CL15 / FX-CL30 + FX-CR50 / FX-CR80S): drops freshly pressed ~85 °C pellets down to ambient +3–5 °C and ≤12.5% safe storage moisture (Industry Reference Value) without thermal cracking, optionally crumbling 3–4 mm broiler feed into 1–2 mm starter chick feed and recycling fines.',
          '6. Dust Control & Quantitative Bagging (FX-DF24/36 + FX-BG50): negative-pressure pulse-jet filtration keeps grinding and tipping pits clean while recovering valuable feed fines, and FX-BG50 weighs/stitches 10–50 kg woven sacks at ±0.2% accuracy (240–360 bags/h, Industry Reference Value).',
        ],
      },
      {
        id: 'shed-height-layout',
        heading: '3. Workshop Area & Ceiling Height Planning (5.0 m vs. 9.0 m Sheds)',
        paragraphs: [
          'Feed mill layout flexibility determines whether you can use an existing warehouse or must erect a higher steel structure. Taller sheds support gravity-fed tower arrangements with shorter horizontal conveyors; lower sheds trade slightly more floor area for inclined screw or belt transfers.',
          'As Industry Reference Values, a compact ground-level 1–2 t/h line typically fits cleanly inside an 80–150 m² bay with ≥5.0–6.0 m eaves height. Moving to a multi-shift 3–5 t/h commercial steel-platform plant generally calls for ≥7.5–9.0 m clear eaves height to accommodate surge bins above the pellet mill, counterflow cooler height (~3.3 m on FX-CL30, Industry Reference Value) and grading screen below.',
        ],
        bullets: [
          'Tip for rented sheds under 6 m: ask our engineering team for a split-level horizontal layout separating the FX-WD grinding pit from the pelletizing-cooling tower so elevator discharge heights stay under your roof trusses.',
          'Always reserve 2.5–3.0 m forklift turning clearance around the raw-grain intake pit and the FX-BG50 finished-bagging pallet zone.',
        ],
      },
      {
        id: 'power-steam-grid',
        heading: '4. Matching Local Voltage (50 Hz vs. 60 Hz) & Steam Boiler Sizing',
        paragraphs: [
          'Two site utilities cause the majority of avoidable delays during feed mill commissioning: motor frequency mismatches and undersized steam conditioning supply.',
        ],
        bullets: [
          'Grid Frequency (50 Hz vs. 60 Hz): Regions such as Indonesia, Vietnam and Central Asia run on 380–415 V / 50 Hz three-phase power, whereas Saudi Arabia, Gulf states and parts of the Philippines run on 380 V / 60 Hz. Running a standard 50 Hz motor on a 60 Hz grid increases RPM by ~20%, risking gearbox overload and thermal trip. Fodderax specifies factory-matched 50 Hz or 60 Hz motors and FX-PL electrical cabinets for your exact site grid.',
          'Steam Boiler Reference Requirement: Commercial FX-PM ring-die pellet lines require dry saturated steam for starch gelatinization and die lubrication. As Industry Reference Values, budget ~80–120 kg/h steam capacity for FX-PM250 (1–2 t/h) and ~150–350 kg/h (typically a 0.3–0.5 t/h steam boiler to retain pressure headroom) for FX-PM320/350 (2.5–5 t/h lines).',
          'Want to avoid boiler installation completely? For farms operating below 1.0 t/h on simple maize-soy poultry formulas, choose a boiler-free FX-PF Flat-Die Pelletizer workshop instead of forcing a steam ring-die line.',
        ],
      },
      {
        id: 'shipping-checklist',
        heading: '5. Container Loading, Wear Parts & Pre-Quote Checklist',
        paragraphs: [
          'A complete 1–2 t/h feed pellet line normally loads into 1× 40HQ container, while 3–5 t/h steel-platform plants require 2× 40HQ containers (Industry Reference Values). Every machine completes no-load and loaded test runs at our factory test base prior to crating, with numbered wiring harnesses and bolted flanges designed for straightforward field assembly.',
          'Use these five site details to plan the motors, container loading and spare parts. For a CIF quote, confirm the equipment configuration, quantity and destination port.',
        ],
        bullets: [
          'Target hourly output (0.5–1 t/h starter, 1–2 t/h, 2–3 t/h or 3–5 t/h) and daily operating hours.',
          'Primary animal species and pellet sizes (poultry starter crumbles, Ø 2–4 mm layer/broiler pellets, Ø 4–8 mm cattle/sheep pellets or sinking/floating aquafeed).',
          'Available building length, width and clear ceiling/eaves height.',
          'Local site voltage & frequency (e.g., 380V/50Hz or 380V/60Hz) plus boiler fuel availability (diesel, gas, wood/biomass or electric).',
          'Destination seaport (e.g., Tanjung Priok, Surabaya, Jeddah, Dammam, Hai Phong) or inland border point for container freight estimation.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-choose-chaff-cutter-vs-straw-shredder',
    category: 'guides',
    categoryLabel: 'Buying Guides',
    title: 'Chaff Cutter (FX-CC) vs. Straw Rubbing Shredder (FX-SR): How to Choose',
    excerpt: 'Matching wet green pasture vs. hard dry corn stalks, cut length by animal species, and electric, diesel or tractor PTO power before requesting a factory quote.',
    date: '2026-11-20',
    readTime: '6 min read',
    author: 'Fodderax Technical Team',
    cover: '/images/materials/mat-01-shred.webp',
    tags: ['FX-CC chaff cutter', 'FX-SR straw shredder', 'cattle feed', 'buying guide'],
    recommendedProductSlug: 'chaff-cutter',
    relatedProductSlugs: ['chaff-cutter', 'straw-rubbing-shredder', 'vertical-tmr-mixer'],
    sections: [
      {
        id: 'wet-vs-dry',
        heading: '1. Start With Your Feedstock: Fresh Green Grass or Hard Dry Stalks?',
        paragraphs: [
          'The single biggest mistake farms make when ordering forage machinery is buying a plain knife-only chaff cutter for hard, dry corn stalks — or buying a fine pulverizer for juicy green Napier grass.',
          'A standard chaff cutter (such as our FX-CC Series) uses sharp alloy blades to slice fresh green stalks cleanly into 10–50 mm pieces without squeezing out moisture. An FX-SR Straw Rubbing Shredder adds a hammer-tooth rubbing stage that crushes tough dry stalk nodes along the fiber into soft filaments so sheep and cattle eat over 95% without leaving hard stems behind.',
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
            ['Small Family Farm', '10–50 cattle / 50–150 sheep', '0.4–1.5 t/h', 'FX-CC Chaff Cutter (FX-CC04/12) or FX-CG Combo'],
            ['Medium Commercial Ranch', '50–300 cattle / 150–800 sheep', '1.5–7.0 t/h', 'FX-SR Straw Rubbing Shredder (FX-SR40 / SR60)'],
            ['Large Dairy / Silage Hub', '300–1,000+ cattle', '6.0–18.0 t/h', 'FX-TC Rotary Tub Hay Cutter or FX-SC Silage Chopper'],
          ],
        },
      },
      {
        id: 'power-options',
        heading: '3. Electric Motor, Diesel Engine or Tractor PTO?',
        paragraphs: [
          'Always verify your site power before confirming an order. Machines below 1.5 t/h can run on 220 V single-phase power; 2–18 t/h machines perform far more reliably on 380–415 V three-phase power (50 Hz or 60 Hz).',
        ],
        bullets: [
          'Electric motor: lowest operating cost and quietest operation inside permanent barns.',
          'Diesel engine: ideal for off-grid grazing sites or regions with frequent power cuts.',
          'Tractor PTO: best for high-capacity FX-SC choppers and FX-TT trailed TMR wagons working in open yards.',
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
    title: 'Two 40HQ Containers of FX-SR & FX-TV TMR Machines Dispatched to Central Asia',
    excerpt: 'Factory load-test sign-off, anti-rust wrapping, Fodderax branded plywood export cases and matched wear-blade kits loaded for winter silage season.',
    date: '2026-11-16',
    readTime: '3 min read',
    author: 'Fodderax Export Logistics',
    cover: '/images/delivery/del-v2-02-container-crate.webp',
    tags: ['delivery', 'central asia', 'FX-TV TMR mixer', 'export packing'],
    recommendedProductSlug: 'vertical-tmr-mixer',
    relatedProductSlugs: ['straw-rubbing-shredder', 'silage-round-baler-wrapper', 'vertical-tmr-mixer'],
    sections: [
      {
        id: 'order-scope',
        heading: '1. Equipment Scope for Winter Silage & TMR Feeding',
        paragraphs: [
          'Fodderax completed final load testing and container dispatch for two 40HQ containers bound for scale dairy and beef ranches in Central Asia. The shipment combines FX-SR Straw Rubbing Shredders, FX-RB Silage Round Baler-Wrappers and FX-TV Stationary Vertical TMR Mixers wired for 380 V / 50 Hz three-phase substations.',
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
          'Fodderax-marked fumigated export plywood crates for control panels, load-cell kits and spare alloy blades.',
          'Reinforced steel-wire container bracing inside both 40HQ containers for smooth multimodal transit.',
        ],
      },
    ],
  },
  {
    slug: 'on-farm-poultry-feed-workshop-economics',
    category: 'industry',
    categoryLabel: 'Industry News',
    title: 'Payback Math: Building a 0.5–3 t/h On-Farm Poultry Self-Mix Workshop',
    excerpt: 'Comparing bagged commercial feed costs against a compact FX-HM grinding, FX-MR 304 stainless mixing and FX-PF boiler-free or FX-PM ring-die pelleting workshop.',
    date: '2026-11-08',
    readTime: '5 min read',
    author: 'Fodderax Engineering Team',
    cover: '/images/cases/case-indonesia-compact.webp',
    tags: ['poultry feed', 'FX-PF flat-die', 'FX-PM pellet mill', 'feed cost'],
    recommendedProductSlug: 'flat-die-pellet-mill',
    relatedProductSlugs: ['hammer-mill-grinder', 'horizontal-ribbon-mixer', 'flat-die-pellet-mill'],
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
          'A self-mixing workshop does not need a multi-story factory. Most 10,000–60,000 bird operations run cleanly inside a single-level 50–80 m² shed.',
        ],
        table: {
          headers: ['Flock Size', 'Daily Feed Need', 'Recommended Line', 'Output Form'],
          rows: [
            ['10,000–30,000 layers', '1.0–3.0 t/day', 'FX-MS Sheller + FX-HM40 Grinder + FX-MR500 Mixer', 'Fresh 3–4 mm mash'],
            ['30,000–60,000 broilers', '3.0–6.5 t/day', 'FX-HM50 Grinder + FX-MR1000 Mixer + FX-PF260/300 Flat-Die', 'Boiler-free Ø 2.5–4 mm pellets'],
            ['60,000+ commercial base', '7–20+ t/day', 'FX-WD Grinder + FX-MP Paddle Mixer + FX-PM Ring-Die + FX-CL Cooler', 'Continuous cooled pellets'],
          ],
        },
      },
      {
        id: 'uniformity',
        heading: '3. Protecting Flock Uniformity With 304 Stainless Mixing',
        paragraphs: [
          'Mineral premixes and amino acids represent a small percentage by weight but drive egg-shell strength and growth rate. Using a dedicated FX-MR 304 Stainless Ribbon Mixer or FX-MP Twin-Shaft Paddle Mixer ensures consistent nutrition in every feeder tray.',
        ],
      },
    ],
  },
  {
    slug: 'vertical-vs-horizontal-tmr-mixer-guide',
    category: 'guides',
    categoryLabel: 'Buying Guides',
    title: 'Stationary Vertical (FX-TV), Trailed (FX-TT) vs. Horizontal TMR (FX-TH): Which Fits Your Barn?',
    excerpt: 'Compare fiber preservation, bale handling, tractor PTO mobility, barn ceiling height and bunk dispensing across all three Fodderax TMR architectures.',
    date: '2026-10-28',
    readTime: '5 min read',
    author: 'Fodderax Technical Team',
    cover: '/images/cases/case-08-im-dual-tmr.webp',
    tags: ['FX-TV TMR', 'FX-TT trailed TMR', 'FX-TH horizontal TMR', 'buying guide'],
    recommendedProductSlug: 'vertical-tmr-mixer',
    relatedProductSlugs: ['vertical-tmr-mixer', 'trailed-tmr-mixer-wagon', 'horizontal-tmr-mixer'],
    relatedSolution: {
      href: '/solutions/tmr-feed-mixer-manufacturer/',
      kicker: 'Factory TMR Lineup',
      title: 'TMR Feed Mixer Manufacturer — Vertical, Trailed PTO & Horizontal (3–20 m³)',
      desc: 'Compare stationary vertical FX-TV, trailed PTO FX-TT and low-barn horizontal FX-TH configurations with matched ±1% load-cell weighing and 40HQ shipping.',
      ctaLabel: 'Compare 3–20 m³ TMR Models →',
    },
    sections: [
      {
        id: 'vertical-strengths',
        heading: '1. Stationary Vertical (FX-TV) & Trailed PTO Vertical (FX-TT)',
        paragraphs: [
          'Vertical conical TMR mixers use heavy serrated vertical augers with minimal pinch points, allowing them to cut whole hay bales and fibrous silage gently while preserving 2–5 cm effective fiber length.',
          'Pair stationary electric FX-TV mixers (5–20 m³) with an FX-FD Feed Delivery Dispenser to cut ranch diesel fuel spend by 40%+ inside permanent sheds. Choose FX-TT Trailed TMR Wagons (5–20 m³) when your ranch has open alleys and existing 45–180 HP tractors.',
        ],
      },
      {
        id: 'horizontal-strengths',
        heading: '2. When a Horizontal TMR Mixer (FX-TH) Makes More Sense',
        paragraphs: [
          'FX-TH Horizontal TMR mixers (3–16 m³) sit lower to the ground for standard-height barns and sheep sheds, producing a finer, uniform blend ideal for sheep, goats and pre-chopped cattle rations.',
        ],
        table: {
          headers: ['Criterion', 'FX-TV Stationary Vertical', 'FX-TT Trailed PTO Wagon', 'FX-TH Horizontal TMR'],
          rows: [
            ['Volume Range', '5–20 m³ (Electric)', '5–20 m³ (45–180 HP PTO)', '3–16 m³ (Low-Height)'],
            ['Best Suited For', 'Central ranch feed rooms', 'Open feedlots & multi-barn hauls', 'Sheep sheds & low barns'],
            ['Bunk Delivery', 'Pairs with FX-FD Dispenser', 'Built-in hydraulic side belt', 'Hydraulic side chute / belt'],
            ['Electronic Weighing', 'Digital load-cell console', 'Multi-cell axle scale', 'Top-mounted load-cell scale'],
          ],
        },
      },
    ],
  },
  {
    slug: 'factory-test-base-iso-quality-control',
    category: 'company',
    categoryLabel: 'Company News',
    title: 'How to Check an FX Machine Trial Report Before Shipment',
    excerpt: 'Compare the model, test material, motor readings and inspection notes with your order before packing.',
    date: '2026-10-15',
    readTime: '4 min read',
    author: 'Fodderax Quality Team',
    cover: '/images/service/service-02-production.webp',
    tags: ['quality control', 'inspection records', 'factory', 'testing'],
    recommendedProductSlug: 'straw-rubbing-shredder',
    relatedProductSlugs: ['chaff-cutter', 'ring-die-pellet-mill', 'water-drop-hammer-mill'],
    sections: [
      {
        id: 'why-test',
        heading: '1. Why Remote Farms Cannot Afford Untested Machinery',
        paragraphs: [
          'When a machine travels thousands of kilometers by sea to a ranch in East Africa, Indonesia or Central Asia, a loose bearing housing or unbalanced rotor delays an entire harvest window.',
          'Before a trial, agree on the material, moisture content and target feed form. Note whether the test uses material or runs without a load.',
        ],
      },
      {
        id: 'checklist',
        heading: '2. What to Look for in a Trial Report',
        paragraphs: [
          'Match the model and serial number on the report to the machine. Ask which of the following checks apply to your order.',
        ],
        bullets: [
          'Rotor dynamic balance and bearing temperature stability under continuous run.',
          'Motor amperage, voltage/frequency verification (220–415 V, 50/60 Hz) and safety guard alignment.',
          'Blade gap tolerance, screen fitment and hydraulic cylinder pressure test (on FX-SB/RB balers & FX-TV/TT/TH TMR doors).',
        ],
      },
    ],
  },
  {
    slug: 'wrapped-round-bale-silage-best-practices',
    category: 'industry',
    categoryLabel: 'Industry News',
    title: 'Anaerobic Round Bale Silage: Moisture, Density & Film Layer Guidelines',
    excerpt: 'Key fermentation parameters that keep FX-RB wrapped corn and pasture silage fresh for 12–24 months without concrete silage pits.',
    date: '2026-10-04',
    readTime: '4 min read',
    author: 'Fodderax Agronomy Desk',
    cover: '/images/materials/mat-02-bale.webp',
    tags: ['FX-RB silage baler', 'forage storage', 'dairy', 'fermentation'],
    recommendedProductSlug: 'silage-round-baler-wrapper',
    relatedProductSlugs: ['silage-round-baler-wrapper', 'automatic-square-baler', 'silage-pit-unloader'],
    sections: [
      {
        id: 'moisture-target',
        heading: '1. Hit the 60–68% Moisture Window',
        paragraphs: [
          'Good lactic fermentation requires rapid oxygen removal and sufficient soluble sugars. Forage above 75% moisture produces effluent loss and poor fermentation; forage below 50% traps oxygen pockets that cause mold.',
          'Chopping or rubbing stalks to 10–30 mm with an FX-SR Straw Rubbing Shredder or FX-SC Trailed Silage Chopper immediately before baling allows tight compaction and fast fermentation.',
        ],
      },
      {
        id: 'film-layers',
        heading: '2. Choosing 2, 4 or 6 Stretch-Film Layers',
        paragraphs: [
          'Our FX-RB Silage Round Baler & Wrapper adjusts automatically between 2 and 6 layers of UV-stabilized stretch film depending on planned storage duration and handling distance.',
        ],
        bullets: [
          '2–3 layers: short-term on-farm feeding within 2–4 months.',
          '4 layers: standard 6–12 month outdoor storage for dairy and beef ranches.',
          '6 layers: long-distance commercial bale transport and 12–24 month dry-season reserves.',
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
