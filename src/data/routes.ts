import map from './core/routes.json';

export const codes = ['en','ar','ru','id','vi'] as const;
export type Locale = typeof codes[number];
export type Page = keyof typeof map.groups;
export const groups = map.groups;
export const pages = Object.keys(groups) as Page[];
export const localized = codes.filter((code) => code !== 'en');
export const additions = localized.flatMap(locale => pages.flatMap(page => {
  const url = groups[page][locale];
  if (map.legacy.includes(url)) return [];
  if (!url.startsWith('/'+locale+'/')) throw new Error('Invalid locale path '+url);
  return [{ params: { locale, path: url.slice(locale.length+2,-1) || undefined }, props: { locale, page } }];
}));
const byPath = new Map<string, Page>();
for (const page of pages) for (const lang of codes) {
  const path = groups[page][lang];
  if (byPath.has(path)) throw new Error('Duplicate URL '+path);
  byPath.set(path,page);
}
if (additions.length !== 66 || byPath.size + Object.keys(map.englishOnly).length !== 167)
  throw new Error('Route inventory mismatch');
export function normalize(input: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/,'');
  const path = input.split(/[?#]/)[0];
  const clean = base && path.startsWith(base+'/') ? path.slice(base.length) : path;
  if (/^\/404(?:\.html|\/)?$/.test(clean)) return '/404.html';
  return clean.replace(/\/?$/, '/');
}
export const keyFor = (pathname: string) => byPath.get(normalize(pathname));
export function switchMap(pathname: string) {
  const key = keyFor(pathname);
  const path = normalize(pathname);
  return key ? groups[key] : {...groups.home, en:path === '/404.html' ? '/' : path};
}
