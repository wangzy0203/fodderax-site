import products from './extractedProducts.json';
import { formerQueries } from './formerQueries';

export const menuLabels: Record<string, string> = {
  'drum-pre-cleaner-magnetic-separator': 'Drum Pre-Cleaner · FX-PS Powder Sifter Cleaner · FX-SLM Magnetic Separator',
  'feed-valves-rotary-distributors': 'Pneumatic Three-Way Valve · FX-PG Pneumatic Slide Gate · FX-RD Rotary Distributor',
};

const current = new Map(products.map(p => [p.slug, [
  p.fxCode, ...p.series.replace(/ SERIES$/, '').split(' / '),
  ...p.specTable.rows.map(row => row[0]),
  ...(menuLabels[p.slug]?.split(' · ').map(text => text.replace(/^FX-\S+ /, '')) || []),
].map(s => s.toLowerCase())]));

export function lookup(slug: string) {
  return [...new Set(current.get(slug))];
}

export function searchFields(slug: string) {
  return { keys: lookup(slug), former: formerQueries[slug] };
}
