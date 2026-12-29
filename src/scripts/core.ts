const root=document.documentElement;
const menu=document.querySelector<HTMLButtonElement>('.burger')!;
const drawer=document.querySelector<HTMLDialogElement>('#mobileDrawer')!;
const quote=document.querySelector<HTMLDialogElement>('#quote')!;
const quoteForm=quote.querySelector<HTMLFormElement>('form')!;
const inferred=quoteForm.querySelector<HTMLInputElement>('[name=inferred_product]')!;
const pageProduct=inferred.value;
const bar=document.querySelector<HTMLElement>('.mobile-bar')!;
new ResizeObserver(()=>root.style.setProperty('--rail',bar.getBoundingClientRect().height+'px')).observe(bar);
menu.onclick=()=>{drawer.showModal();menu.setAttribute('aria-expanded','true')};
drawer.addEventListener('close',()=>menu.setAttribute('aria-expanded','false'));
drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>drawer.close()));
matchMedia('(min-width: 1121px)').addEventListener('change',e=>{if(e.matches)drawer.close()});
for(const dialog of [drawer,quote]){
  dialog.querySelector<HTMLButtonElement>('[data-dismiss]')!.onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
}
document.querySelectorAll<HTMLButtonElement>('[data-quote]').forEach(button=>button.onclick=()=>{
  if(drawer.open)drawer.close();
  const {product='',model='',tier=''}=button.dataset;
  const subject=model&&!product.startsWith(model)?model+' · '+product:product;
  inferred.value=[subject||pageProduct,tier].filter(Boolean).join(' · ');
  quoteForm.querySelector<HTMLElement>('[data-form-msg]')!.textContent='';
  quote.showModal();
  quote.scrollTop=0;
  quoteForm.querySelector<HTMLInputElement>('[name=name]')!.focus({preventScroll:true});
});
document.querySelectorAll<HTMLElement>('[data-gallery]').forEach(group=>{
  const buttons=[...group.querySelectorAll<HTMLButtonElement>('[data-slide]')];
  const frames=[...group.querySelectorAll<HTMLElement>('[data-frame]')];
  buttons.forEach((b,i)=>b.onclick=()=>{
    buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));
    frames.forEach((frame,j)=>frame.hidden=i!==j);
  });
});
const input=document.querySelector<HTMLInputElement>('[data-filter-input]');
if(input){
  const cards=[...document.querySelectorAll<HTMLElement>('[data-item]')];
  const buttons=[...document.querySelectorAll<HTMLButtonElement>('[data-category]')];
  const clear=document.querySelector<HTMLButtonElement>('[data-clear]')!;
  let selected='';
  function filter(){
    const query=input!.value.trim().toLowerCase();
    let matches=0;
    for(const card of cards){
      card.hidden=!!selected&&card.dataset.filter!==selected||!card.dataset.name!.toLowerCase().includes(query);
      if(!card.hidden)matches++;
    }
    clear.hidden=!query&&!selected;
    document.querySelector('output')!.textContent=matches+' / '+cards.length;
    buttons.forEach(button=>button.setAttribute('aria-pressed',String(selected===button.dataset.category)));
  }
  buttons.forEach(button=>button.onclick=()=>{selected=button.dataset.category!;filter()});
  clear.onclick=()=>{input.value='';selected='';filter();input.focus()};
  input.oninput=filter;
  // A hash arriving from a home card must also work after a bfcache restore.
  function locate() {
    const card = document.getElementById(location.hash.slice(1))?.closest<HTMLElement>('[data-item]');
    if (!card) return;
    if (card.hidden) { input!.value=''; selected=''; filter(); }
    card.scrollIntoView({block:'center',behavior:'instant'});
  }
  window.addEventListener('pageshow',locate);
  window.addEventListener('hashchange',locate);
}
