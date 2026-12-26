import { SITE } from './site';
import { codes, groups, keyFor, pages, switchMap, type Locale } from './routes';
export type LocaleCode = Locale;
export { whatsappUrlAr, whatsappUrlRu, whatsappUrlId, whatsappUrlVi } from './contacts';
export const HREFLANG_GROUPS = pages.filter(k=>k !== 'thanks').map(k=>groups[k]);
export const LOCALE_OG_MAP = {en:'en_US', ar:'ar_SA', ru:'ru_RU', id:'id_ID', vi:'vi_VN'};
export function findHreflangGroup(pathname:string) {
  const key = keyFor(pathname);
  return key && key !== 'thanks' ? groups[key] : undefined;
}
export function getSwitchHref(pathname:string,locale:Locale) {
  return switchMap(pathname)[locale];
}
export function getHreflangAlternates(pathname:string, siteUrl:string=SITE.url) {
  const group = findHreflangGroup(pathname);
  if (!group) return [];
  const base = siteUrl.replace(/\/+$/,'') + import.meta.env.BASE_URL.replace(/\/$/,'');
  return [...codes,'x-default' as const].map(hreflang=>({
    hreflang, href:base + group[hreflang === 'x-default' ? 'en' : hreflang]
  }));
}
export function getOgLocaleAlternates(pathname:string, locale:Locale) {
  return findHreflangGroup(pathname) ? codes.filter(key=>key!==locale).map(key=>LOCALE_OG_MAP[key]) : [];
}
