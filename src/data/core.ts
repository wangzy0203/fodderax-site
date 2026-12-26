import products from './core/products.json';
import solutions from './core/solutions.json';
import media from './core/media.json';
import { groups, type Page } from './routes';
import { type Context } from '../i18n/resolve';

export { products,solutions,media };
export type Slug = keyof typeof products;
export type Line = keyof typeof solutions;
export const slugs=Object.keys(products) as Slug[];
export const lines=Object.keys(solutions) as Line[];
export const machineFor=(page:Page)=>slugs.find(s=>products[s].page_key===page);
export const productField=(slug:Slug,field='card')=>'products.'+field+'.'+slug.replaceAll('-','_');
export const label=(c:Context,slug:Slug)=>products[slug].code+' · '+c.text(productField(slug));
export const isLine=(page:Page):page is Line=>Object.hasOwn(solutions,page);
export const productImage=(slug:Slug)=>media.machines[slug].image;
export function asset(suffix:string) {
  const entry=media.factory.find(i=>i.slot_suffix==='about.'+suffix);
  if (!entry) throw new Error('Missing image '+suffix);
  return entry;
}
export function subject(c:Context) {
  const slug=machineFor(c.page);
  return slug ? label(c,slug) : isLine(c.page) ? c.text('home.link.'+c.page) : '';
}

type Field = {pattern:string;tokens:{value:string;display?:string}[];slot_suffix?:string};
function format(field:Field) {
  return field.pattern.replace(/\{(\d+)\}/g,(_,i)=>field.tokens[i].display ?? field.tokens[i].value);
}
function cell(c:Context,field:Field,key?:string) {
  const value=format(field);
  if (!key) return {value,key:''};
  const localized=c.text(key);
  const numbers=(v:string)=>v.match(/FX-[A-Z0-9-]+|\d+/g)?.join('|');
  if (numbers(value)!==numbers(localized)) throw new Error('Numeric drift '+c.slot(key));
  return {value:localized,key};
}
export function specs(c:Context) {
  if(isLine(c.page)){
    const line=solutions[c.page];
    return {columns:line.column_keys, rows:line.tier_rows.map(row=>
      row.fields.map((field:Field)=>cell(c,field,field.slot_suffix)))};
  }
  const ref=products[machineFor(c.page)!].reference!;
  const rows=ref.rows.map((r,i)=>{
    const values=[{value:r.model,key:''}, ...r.quantities.map((q,j)=>{
      const key=`cell.r${i+1}_c${j+2}`;
      if(format(q)!==r.cells[j+1]) throw new Error('Reference mismatch '+r.model);
      return cell(c,q,c.has(key)?key:undefined);
    })];
    if(r.model!==r.cells[0] || values.length!==ref.column_keys.length) throw new Error(r.model);
    return values;
  });
  return {columns:ref.column_keys,rows};
}
export function faq(c:Context){
  return c.list('faq.q').map(n=>({q:'faq.q'+n,a:'faq.a'+n}));
}
export function pathItems(c:Context){
  const items=[{url:groups.home[c.locale],key:'shared.nav.home'}];
  if(machineFor(c.page)) items.push({url:c.link('products'),key:'shared.nav.products'});
  if(c.page!=='home')items.push({url:c.link(c.page),key:isLine(c.page)?'home.link.'+c.page:'hero.h1'});
  return items;
}
