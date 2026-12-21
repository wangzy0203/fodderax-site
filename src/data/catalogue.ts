import { getProductBySlug } from './products';

// Buyer-facing labels are separate from the specification and search records.
export const machineLabels: Record<string, string> = {
  "vertical-tmr-mixer": "FX-TV Stationary Vertical TMR Mixer",
  "trailed-tmr-mixer-wagon": "FX-TT Trailed TMR Mixer Wagon",
  "horizontal-tmr-mixer": "FX-TH Horizontal TMR Mixer",
  "trailed-silage-chopper": "FX-SC Trailed Silage Chopper",
  "disc-chaff-cutter": "FX-TC Rotary Tub Hay Cutter",
  "straw-rubbing-shredder": "FX-SR Straw Rubbing Shredder",
  "chaff-cutter": "FX-CC Chaff Cutter",
  "drum-chaff-cutter": "FX-CD Drum Chaff Cutter",
  "chaff-grain-combo": "FX-CG Chaff & Grain Combo",
  "silage-round-baler-wrapper": "FX-RB Silage Round Baler & Wrapper",
  "automatic-square-baler": "FX-SB Automatic Square Baler",
  "feed-delivery-dispenser": "FX-FD Feed Delivery Dispenser",
  "silage-pit-unloader": "FX-SU Silage Pit Unloader",
  "wood-sawdust-crusher": "FX-WC Wood Sawdust Crusher",
  "heavy-duty-timber-crusher": "FX-WC Heavy-Duty Timber Crusher",
  "mobile-branch-shredder": "FX-BC Mobile Branch Shredder",
  "ring-die-pellet-mill": "FX-PM Horizontal Ring-Die Feed Pellet Mill",
  "vertical-ring-die-pellet-mill": "FX-PV Vertical Ring-Die Pellet Mill",
  "feed-aquafeed-extruder": "FX-EX Feed & Aquafeed Extruder",
  "twin-shaft-paddle-mixer": "FX-MP Twin-Shaft Paddle Mixer",
  "water-drop-hammer-mill": "FX-WD Water-Drop Hammer Mill",
  "horizontal-ribbon-mixer": "FX-MR Horizontal Ribbon Mixer",
  "hammer-mill-grinder": "FX-HM Cyclone Hammer Mill Grinder",
  "flat-die-pellet-mill": "FX-PF Flat-Die Feed Pellet Mill",
  "maize-husker-sheller": "FX-MS Maize Husker & Sheller",
  "drum-pre-cleaner-magnetic-separator": "FX-SL63 Feed Cleaners & Magnetic Separator",
  "uniform-impeller-screw-feeder": "FX-FE Impeller & Screw Uniform Feeder",
  "screw-drag-feed-conveyor": "FX-SLC Screw & Drag Feed Conveyor",
  "feed-bucket-elevator": "FX-SLE Commercial Feed Bucket Elevator",
  "galvanized-feed-silo": "FX-SLB Galvanized Feed Storage & Batching Silo",
  "pulse-jet-dust-collector": "FX-DF Pulse-Jet & Cyclone Dust Collector",
  "feed-belt-rotary-dryer": "FX-DR Multi-Layer Belt & Rotary Feed Dryer",
  "counterflow-pellet-cooler": "FX-CL Counterflow Pellet Cooler",
  "pellet-crumbler-grading-sieve": "FX-CR Pellet Crumbler & Rotary Grading Sieve",
  "automatic-bagging-scale": "FX-BG Automatic Quantitative Bagging Scale",
  "horizontal-forage-pellet-mill": "FX-FP Horizontal Forage Pellet Mill",
  "vertical-ultra-fine-pulverizer": "FX-UP Vertical Ultra-Fine Pulverizer",
  "single-shaft-paddle-mixer": "FX-SP Single-Shaft Paddle Mixer",
  "forage-grinder": "FX-FG Forage Grinder",
  "retention-conditioner": "FX-RC Retention Conditioner",
  "liquid-adding-system": "FX-LA Liquid Adding System",
  "feed-valves-rotary-distributors": "FX-PT Feed Valves & Rotary Distributors"
};
export const categories = [
  {
    "slug": "commercial-feed-mills",
    "name": "Commercial Feed Mill & Pellet Lines (1–10 t/h)",
    "short": "Commercial Feed Mills",
    "image": "/images/solutions/sol03-commercial-hero.webp"
  },
  {
    "slug": "poultry-self-mix-workshops",
    "name": "Poultry & On-Farm Self-Mix Workshops (0.3–3 t/h)",
    "short": "On-Farm Self-Mix",
    "image": "/images/solutions/sol02-poultry-hero.webp"
  },
  {
    "slug": "cattle-sheep-forage-tmr",
    "name": "Cattle & Sheep Forage, TMR & Bedding",
    "short": "Cattle & Sheep Equipment",
    "image": "/images/solutions/sol01-ruminant-hero.webp"
  },
  {
    "slug": "retrofit-smart-upgrade",
    "name": "Ranch & Mill Retrofit & Smart Upgrade",
    "short": "Retrofit & Smart",
    "image": "/images/solutions/sol04-smart-hero.webp"
  }
];
export const featured = [
  "ring-die-pellet-mill",
  "vertical-ring-die-pellet-mill",
  "feed-aquafeed-extruder",
  "water-drop-hammer-mill",
  "twin-shaft-paddle-mixer",
  "vertical-tmr-mixer",
  "trailed-tmr-mixer-wagon",
  "silage-round-baler-wrapper"
];

export function machine(slug: string) {
  const item = getProductBySlug(slug);
  const label = machineLabels[slug];
  if (!item || !label) throw new Error('Missing catalogue entry ' + slug);
  const split = label.indexOf(' ');
  return { item, label, code:label.slice(0, split), name:label.slice(split+1) };
}
