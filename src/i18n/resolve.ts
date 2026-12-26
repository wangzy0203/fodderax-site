import en from './en.json';
import ar from './ar.json';
import ru from './ru.json';
import id from './id.json';
import vi from './vi.json';
import { groups, type Locale, type Page } from '../data/routes';

export const books: Record<Locale, Record<string, string>> = {en,ar,ru,id,vi};
export function copy(locale: Locale, key: string) {
  const value = books[locale][key];
  if (!value) throw new Error('Missing locked slot '+locale+'.'+key);
  return value;
}
export const prompts = Object.fromEntries(Object.keys(books).map(lang => [lang,
  Object.fromEntries(['message','equivalent','fallback','dismiss'].map(k =>
    [k,copy(lang as Locale,'shared.prompt.'+k)]))
]));
export function context(locale: Locale, page: Page) {
  const qualify = (key: string) => /^(shared|home|products|about|contact|thanks)\./.test(key) ? key : page+'.'+key;
  const text = (key: string) => copy(locale,qualify(key));
  const has = (key: string) => Object.hasOwn(books[locale],qualify(key));
  const slot = (key: string) => locale + '.' + qualify(key);
  const link = (key: Page) => groups[key][locale];
  function attr(key: string, name: string) {
    return { [name]:text(key), ['data-i18n-'+name]:slot(key) };
  }
  function list(stem: string, first=1) {
    const numbers: number[] = [];
    for (let i=first;has(stem+i);i++) numbers.push(i);
    return numbers;
  }
  return {locale,page,text,has,link,slot,attr,list};
}
export type Context = ReturnType<typeof context>;
