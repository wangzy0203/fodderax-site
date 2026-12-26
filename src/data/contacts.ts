import { copy } from '../i18n/resolve';
import type { Locale } from './routes';

export const contacts = {
  email: 'sales@fodderax.com',
  display: '+86 175 0399 6333',
  number: '8617503996333',
  tel: 'tel:+8617503996333',
  action: '/api/inquiry.php'
} as const;
export function chat(locale: Locale, contextLabel?: string) {
  const key = contextLabel ? 'context' : 'greeting';
  const text = copy(locale,'shared.whatsapp.'+key).replace('${contextLabel}',()=>contextLabel || '');
  return `https://wa.me/${contacts.number}?text=${encodeURIComponent(text)}`;
}
export const whatsappUrlAr = (label?: string) => chat('ar',label);
export const whatsappUrlRu = (label?: string) => chat('ru',label);
export const whatsappUrlId = (label?: string) => chat('id',label);
export const whatsappUrlVi = (label?: string) => chat('vi',label);
