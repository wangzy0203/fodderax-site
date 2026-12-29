import type { Locale } from '../data/routes';
const hint = document.querySelector<HTMLElement>('#fx-prompt')!;
const messages=JSON.parse(hint.dataset.prompt!);
const wrap=document.querySelector<HTMLElement>('.lang-wrap')!;
const toggle=wrap.querySelector<HTMLButtonElement>('[data-lang-toggle]')!;
const links=[...wrap.querySelectorAll<HTMLAnchorElement>('a[data-switch]')];
const known=(code:string | null): code is Locale => !!code && links.some(a=>a.dataset.switch===code);
const pref='fx_lang_pref_v1', dismissed='fx_lang_banner_dismissed';
function get(k:string){try{return localStorage.getItem(k)}catch{return null}}
function put(k:string,v:string){try{localStorage.setItem(k,v)}catch{}}
function openMenu(open:boolean){
  if(wrap.classList.contains('open')===open)return;
  wrap.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',String(open));
}
toggle.addEventListener('click',()=>openMenu(!wrap.classList.contains('open')));
wrap.addEventListener('keydown',e=>{
  if(e.key==='Escape'){openMenu(false);toggle.focus();return}
  if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
  e.preventDefault(); openMenu(true);
  const at=links.indexOf(document.activeElement as HTMLAnchorElement);
  const next=e.key==='Home'?0:e.key==='End'?links.length-1:
    e.key==='ArrowDown'?(at+1)%links.length:at<=0?links.length-1:at-1;
  links[next].focus();
});
wrap.addEventListener('focusout',e=>{if(!wrap.contains(e.relatedTarget as Node))openMenu(false)});
document.addEventListener('click',e=>{
  const a=(e.target as Element).closest<HTMLAnchorElement>('a[data-switch]');
  if(a && known(a.dataset.switch || null))put(pref,a.dataset.switch!);
  if(!wrap.contains(e.target as Node) || a)openMenu(false);
});
function fragments(){
  if(hint.dataset.page!=='about')return;
  const hash=/^#(support|downloads|delivery|parts|faq)$/.test(location.hash)?location.hash:'';
  document.querySelectorAll<HTMLAnchorElement>('a[data-switch]').forEach(a=>{a.hash=hash});
}
function suggest(){
  if(known(get(pref)) || Number(get(dismissed))>Date.now())return;
  const lang=Array.from(navigator.languages || [],v=>v.toLowerCase().split('-')[0])
    .map(v=>v==='in'?'id':v).find(known);
  if(!lang || lang===document.documentElement.lang)return;
  const words=messages[lang];
  const target=links.find(a=>a.dataset.switch===lang)!;
  const message=document.createElement('span'), action=document.createElement('a'), close=document.createElement('button');
  message.textContent=words.message;
  action.href=target.href; action.hreflang=lang; action.dataset.switch=lang;
  action.textContent=hint.dataset.page ? words.equivalent : words.fallback;
  close.type='button'; close.textContent='×'; close.setAttribute('aria-label',words.dismiss);
  close.onclick=()=>{put(dismissed,String(Date.now()+30*86400000));hint.hidden=true};
  hint.lang=lang; hint.dir=lang==='ar'?'rtl':'ltr';
  hint.replaceChildren(message,action,close);
  // The floating suggestion must not cover section tabs or anchors as the page scrolls.
  const align=()=>hint.toggleAttribute('data-scrolled',window.scrollY>1);
  align();
  window.addEventListener('scroll',align,{passive:true});
  hint.hidden=false;
}
const header=document.getElementById('siteHeader')!;
new ResizeObserver(()=>hint.style.top=header.getBoundingClientRect().height+'px').observe(header);
suggest();
fragments();
window.addEventListener('hashchange',fragments);
window.addEventListener('pageshow',()=>{if(known(get(pref))||Number(get(dismissed))>Date.now())hint.hidden=true});
