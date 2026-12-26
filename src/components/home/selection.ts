const gallery=document.querySelector<HTMLElement>('.selection [data-gallery]')!;
const dots=[...gallery.querySelectorAll<HTMLButtonElement>('[data-slide]')];
gallery.querySelectorAll<HTMLButtonElement>('[data-slide-step]').forEach(button=>{
  button.onclick=()=>{
    const i=dots.findIndex(dot=>dot.ariaPressed==='true');
    dots[(i+Number(button.dataset.slideStep)+dots.length)%dots.length].click();
  };
});
const form=document.querySelector<HTMLFormElement>('.contact form')!;
const topic=form.querySelector<HTMLSelectElement>('select')!;
const message=form.querySelector('textarea')!;
topic.onchange=()=>{
  if(!message.value || message.value===message.dataset.preset)
    message.value=message.dataset.preset=topic.selectedOptions[0].dataset.note||'';
};
const rail=document.querySelector<HTMLElement>('.rail')!;
new IntersectionObserver(entries=>rail.classList.toggle('away',entries[0].isIntersecting))
  .observe(document.querySelector('#machine-finder')!);
const filter=document.querySelector<HTMLDetailsElement>('.quick-filter')!;
const input=filter.querySelector('input')!;
const result=filter.querySelector('output')!;
const catalogue=document.querySelector<HTMLElement>('#product-range')!;
function applyFilter() {
  const query=input.value.trim().toLowerCase();
  const panel=catalogue.querySelector('.machines:not([hidden])')!;
  const cards=[...panel.querySelectorAll('a')];
  for (const card of cards)
    card.hidden=!!query && ![card.textContent,card.title].join(' ').toLowerCase().includes(query);
  const tally=document.createElement('bdi');
  tally.dir='ltr';
  tally.textContent=cards.filter(card=>!card.hidden).length+' / '+cards.length;
  result.replaceChildren(tally);
}
input.addEventListener('input',applyFilter);
function clearFilter(){ input.value=''; applyFilter(); }
filter.querySelector('button')!.onclick=()=>{clearFilter();input.focus()};
filter.ontoggle=()=>{clearFilter();if(filter.open)input.focus({preventScroll:true})};
catalogue.querySelectorAll('.choices button').forEach(el=>el.addEventListener('click',()=>queueMicrotask(clearFilter)));
export {};
