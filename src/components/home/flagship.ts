import content from './content.json';
import ui from './ui.json';
import locked from '../../i18n/flagship.json';
import { showcase as explainer } from '../../data/explainerVideos';
import { keyFor, groups, type Locale } from '../../data/routes';
import { slugs } from '../../data/core';

// The site has one set of cameras, product IDs, media paths and link targets.
// The lock can replace only individual string leaves, never objects or arrays.
const source = {content, ui, explainer};
type Language = Exclude<Locale, 'en'>;
function localize(locale: Language) {
  const result = structuredClone(source);
  const entries = Object.entries(locked[locale]);
  if (entries.length !== 521) throw new Error('Incomplete home lock ' + locale);
  for (const [path, value] of entries) {
    const fields = path.replace(/\[(\d+)\]/g, '.$1').split('.');
    const key = fields.pop()!;
    let node: any = result;
    for (const field of fields) {
      if (!Object.hasOwn(node,field)) throw new Error('Unknown home path ' + path);
      node = node[field];
    }
    if (!Object.hasOwn(node,key) || typeof node[key] !== 'string' || !value || value.normalize() !== value)
      throw new Error('Invalid home slot ' + locale + '.' + path);
    node[key] = value;
  }
  result.content.locale = locale;
  result.content.dir = locale === 'ar' ? 'rtl' : 'ltr';
  return result;
}
export const catalogueAnchors: Record<string,string> = {
  'alfalfa-grass-pellet-line':'vertical-ring-die-pellet-mill',
  'tmr-feed-mixer-manufacturer':'vertical-tmr-mixer',
  'retrofit-smart-upgrade':'retention-conditioner',
  'commercial-feed-mills':'ring-die-pellet-mill',
  'cattle-sheep-forage-tmr':'trailed-tmr-mixer-wagon'
};
export function flagship(locale:Locale = 'en') {
  const book = locale === 'en' ? source : localize(locale);
  function href(value:string) {
    if (locale === 'en' || value.startsWith('#') || value.startsWith('/news/')) return value;
    if (value === '/solutions/') return groups.home[locale]+'#core-lines';
    if (value === '/solutions/#cases') return groups.about[locale]+'#delivery';
    const [route,hash] = value.split('#');
    const key = keyFor(route);
    if (key) return groups[key][locale]+(hash ? '#'+hash : '');
    const slug = route.match(/^\/(?:solutions|products)\/([a-z0-9-]+)\/$/)?.[1];
    if (slug && (slugs.some(name=>name===slug) || Object.hasOwn(catalogueAnchors,slug)))
      return groups.products[locale]+'#'+slug;
    throw new Error('Missing home link ' + value);
  }
  return {...book, locale, localized:locale !== 'en', rtl:locale === 'ar', href};
}
export type Home = ReturnType<typeof flagship>;
