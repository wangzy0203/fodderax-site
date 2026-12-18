import { SITE } from './site';

export type LocaleCode = 'en' | 'ru' | 'ar';

export interface HreflangGroup {
  en: string;
  ru?: string;
  ar?: string;
}

/**
 * Bidirectional hreflang mapping between English pages and localized landing sections (RU + AR).
 */
export const HREFLANG_GROUPS: HreflangGroup[] = [
  {
    en: '/',
    ru: '/ru/',
    ar: '/ar/',
  },
  {
    en: '/solutions/1-5-tph-feed-pellet-production-line/',
    ru: '/ru/linii-granulirovaniya-kombikorma/',
    ar: '/ar/feed-pellet-production-line/',
  },
  {
    en: '/solutions/ruminant-forage-tmr/',
    ru: '/ru/smesiteli-kormorazdatchiki-tmr/',
    ar: '/ar/tmr-feed-mixer/',
  },
  {
    en: '/products/silage-round-baler-wrapper/',
    ru: '/ru/press-podborshchiki-silosa/',
    ar: '/ar/silage-baler-wrapper/',
  },
];

function normalizePath(pathname: string): string {
  if (!pathname) return '/';
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const path = pathname.split('?')[0].split('#')[0];
  const clean = base && path.startsWith(base + '/') ? path.slice(base.length) : path;
  if (clean === '/') return '/';
  return clean.endsWith('/') ? clean : `${clean}/`;
}

export function findHreflangGroup(pathname: string): HreflangGroup | undefined {
  const norm = normalizePath(pathname);
  return HREFLANG_GROUPS.find((g) => g.en === norm || g.ru === norm || g.ar === norm);
}

export function getHreflangAlternates(
  pathname: string,
  siteUrl: string = SITE.url
): { hreflang: string; href: string }[] {
  const group = findHreflangGroup(pathname);
  if (!group) return [];
  const base = siteUrl.replace(/\/+$/, '') + import.meta.env.BASE_URL.replace(/\/$/, '');
  const list: { hreflang: string; href: string }[] = [
    { hreflang: 'en', href: `${base}${group.en}` },
  ];
  if (group.ru) list.push({ hreflang: 'ru', href: `${base}${group.ru}` });
  if (group.ar) list.push({ hreflang: 'ar', href: `${base}${group.ar}` });
  list.push({ hreflang: 'x-default', href: `${base}${group.en}` });
  return list;
}

export const LOCALE_OG_MAP: Record<LocaleCode, string> = {
  en: 'en_US',
  ru: 'ru_RU',
  ar: 'ar_SA',
};

export function getOgLocaleAlternates(pathname: string, current: LocaleCode): string[] {
  const group = findHreflangGroup(pathname);
  if (!group) return [];
  const res: string[] = [];
  if (current !== 'en' && group.en) res.push(LOCALE_OG_MAP.en);
  if (current !== 'ru' && group.ru) res.push(LOCALE_OG_MAP.ru);
  if (current !== 'ar' && group.ar) res.push(LOCALE_OG_MAP.ar);
  return res;
}

export function getSwitchHref(pathname: string, target: LocaleCode): string {
  const norm = normalizePath(pathname);
  if (norm === '/404/' || norm === '/404.html/') {
    if (target === 'ru') return '/ru/';
    if (target === 'ar') return '/ar/';
    return '/';
  }
  const currentLocale: LocaleCode = norm.startsWith('/ru/')
    ? 'ru'
    : norm.startsWith('/ar/')
      ? 'ar'
      : 'en';
  if (target === currentLocale) {
    return norm;
  }
  const group = findHreflangGroup(norm);
  if (group && group[target]) {
    return group[target] as string;
  }
  if (target === 'ru') return '/ru/';
  if (target === 'ar') return '/ar/';
  return '/';
}

export function whatsappUrlRu(contextLabel?: string): string {
  const msg = contextLabel
    ? `Здравствуйте, Fodderax! Интересует ${contextLabel}. Прошу прислать характеристики и КП (FOB / CIF / Хоргос).`
    : `Здравствуйте, Fodderax! Прошу прислать каталог и коммерческое предложение на кормовое оборудование.`;
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

export function whatsappUrlAr(contextLabel?: string): string {
  const msg = contextLabel
    ? `السلام عليكم Fodderax، أرغب في الاستفسار عن ${contextLabel}. يرجى إرسال المواصفات وعرض السعر (FOB / CIF جدة أو الدمام).`
    : `السلام عليكم Fodderax، أرغب في الحصول على كتالوج وعرض سعر لمعدات تصنيع الأعلاف وخلطها.`;
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}
