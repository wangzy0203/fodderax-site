import { SITE } from './site';
import { codes } from './routes';
export const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.brand,
  legalName: SITE.legalName,
  url: SITE.url,
  logo: `${SITE.url}/images/brand/logo-light.png`,
  email: SITE.email,
  telephone: SITE.phoneDisplay,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: SITE.phoneDisplay,
    email: SITE.email,
    contactType: 'sales',
    availableLanguage: codes,
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Zhengzhou',
    addressRegion: 'Henan',
    addressCountry: 'CN',
  },
  knowsAbout: [
    'Animal Feed Machinery',
    'TMR Feed Mixers',
    'Ring-Die Feed Pellet Mills',
    'Flat-Die Feed Pellet Machines',
    'Silage Round Balers and Wrappers',
    'Forage Processing Equipment',
    'Turnkey Commercial Feed Mills',
    'Floating Aquafeed Extruders',
  ],
  sameAs: SITE.socials.map((s) => s.href),
};
