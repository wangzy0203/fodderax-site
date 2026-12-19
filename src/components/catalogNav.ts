import { PRODUCT_CATEGORIES, SOLUTIONS } from '../data/site';

// Navigation order only. Keep the original pillar numbers and search index.
const order = [1, 2, 0, 3];
export const productMenu = order.map(i => PRODUCT_CATEGORIES[i]);
export const solutionMenu = order.map(i => SOLUTIONS[i]);
export const feedLines = [
  { num: "01", name: "Poultry Feed Pelleting", scene: "poultry", href: "/solutions/on-farm-poultry-feed/",
    target: "Chicken & Duck", summary: "Mash, crumbles, and pellets using grinding, mixing, optional ring-die or flat-die pelleting, cooling, and crumbling.",
    stages: "Grind · Mix · Pellet · Cool · Crumble", cta: "View Poultry Solutions" },
  { num: "02", name: "Ruminant Feed Pelleting", scene: "ruminant", href: "/solutions/commercial-feed-aqua/",
    target: "Cattle & Sheep", summary: "Concentrate mash, concentrate pellets, and forage pellets using coarse grinding, optional molasses mixing, and ring-die pelleting.",
    stages: "Coarse Grind · Mix · Pellet · Cool", cta: "View Ruminant Solutions" },
  { num: "03", name: "Aquafeed Extrusion", scene: "aqua", href: "/solutions/commercial-feed-aqua/",
    target: "Fish, Shrimp & Crab", summary: "Floating extruded pellets and dense sinking pellets with fine grinding, extrusion or ring-die pelleting, drying, coating, and cooling.",
    stages: "Fine Grind · Extrude · Dry · Coat · Cool", cta: "View Aquafeed Solutions" },
  { num: "04", name: "Pet Food Extrusion", scene: "pet", href: "/solutions/commercial-feed-aqua/",
    target: "Dry Kibble", summary: "Shaped and coated extruded dry kibble with fine grinding, extrusion, multi-layer drying, oil coating, and cooling.",
    stages: "Fine Grind · Extrude · Dry · Coat · Cool", cta: "View Pet Food Solutions" },
] as const;
