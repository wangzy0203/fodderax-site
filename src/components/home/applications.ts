const triggers=Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-line]'));
function show(trigger:HTMLAnchorElement,direct=false){
 const modal=document.getElementById(trigger.hash.slice(1)) as HTMLDialogElement;
 if(direct)trigger.scrollIntoView({block:'center',behavior:'instant'});
 const restore=scrollY;
 const prior=direct?'#business-lines':location.hash;

 modal.showModal();
 modal.scrollTop=0;
 if(!direct)history.replaceState(history.state,'',trigger.hash);
 modal.addEventListener('close',()=>{
  if(location.hash===trigger.hash)history.replaceState(history.state,'',location.pathname+location.search+prior);
  scrollTo({top:restore,behavior:'instant'});
  if(document.querySelector('#quoteModal[hidden]'))trigger.focus({preventScroll:true})
 },{once:true});
}
for(const trigger of triggers)trigger.addEventListener('click',event=>{
 if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 show(trigger)
});
for(const modal of document.querySelectorAll<HTMLDialogElement>('.line-detail')){
 modal.addEventListener('click',event=>{
  if(event.target===modal || (event.target as Element).closest('.dismiss-line,[data-open-quote]'))modal.close();
 });
}
function follow(){
 const trigger=triggers.find(t=>t.hash===location.hash);
 if(trigger&&!document.querySelector('dialog[open]'))show(trigger,true);
}
addEventListener('hashchange',follow);
addEventListener('pageshow',()=>requestAnimationFrame(follow),{once:true});
// Move the loaded photo into the viewer so the gallery never keeps a duplicate.
const viewer=document.querySelector<HTMLDialogElement>('.photo-viewer')!;
const pane=viewer.querySelector<HTMLElement>('.photo-scroll')!;
const zoom=viewer.querySelector<HTMLButtonElement>('.zoom')!;
function toggleZoom(){
  const big=pane.classList.toggle('enlarged');
  zoom.ariaPressed=String(big);
  if(zoom.dataset.expand)zoom.ariaLabel=big?zoom.dataset.collapse!:zoom.dataset.expand;
  pane.scrollLeft=(pane.scrollWidth-pane.clientWidth)/2;
  pane.scrollTop=(pane.scrollHeight-pane.clientHeight)/2;
}
zoom.addEventListener('click',toggleZoom);
pane.addEventListener('click',e=>{if(e.target instanceof HTMLImageElement)toggleZoom()});
const photos=[...document.querySelectorAll<HTMLButtonElement>('[data-photo]')];
let queuedPhoto:HTMLButtonElement|undefined;
for(const control of viewer.querySelectorAll<HTMLButtonElement>('[data-step]')){
  control.onclick=()=>{
    const index=photos.findIndex(el=>!el.querySelector('img'));
    queuedPhoto=photos[(index+Number(control.dataset.step)+photos.length)%photos.length];
    viewer.close();
  };
}
for(const button of photos){
  button.addEventListener('click',()=>{
    const photo=button.querySelector('img')!;
    const before=photo.sizes;
    const y=window.scrollY;
    pane.append(photo);
    pane.classList.remove('enlarged');
    pane.setAttribute('aria-label',photo.alt);
    zoom.ariaPressed='false';
    if(zoom.dataset.expand)zoom.ariaLabel=zoom.dataset.expand;
    photo.sizes=photo.getAttribute('width')+'px';
    viewer.showModal();
    viewer.addEventListener('close',()=>{
      photo.sizes=before;
      button.prepend(photo);
      if(queuedPhoto){
        const next=queuedPhoto;
        queuedPhoto=undefined;
        next.click();
        return;
      }
      window.scrollTo({top:y,behavior:'instant'});
      button.focus({preventScroll:true});
    },{once:true});
  });
}
viewer.addEventListener('click',event=>{
  if(event.target===viewer||event.target===pane||(event.target as HTMLElement).closest('button[autofocus]'))viewer.close();
});
export {};

for (const picker of document.querySelectorAll('[data-picker]')) {
  const choices = picker.querySelectorAll<HTMLButtonElement>('.choices button');
  function select(active: HTMLButtonElement) {
    for (const choice of choices) {
      choice.setAttribute('aria-pressed', String(choice === active));
      document.getElementById(choice.getAttribute('aria-controls')!)!.hidden = choice !== active;
    }
  }
  choices.forEach(choice => choice.addEventListener('click', () => select(choice)));
  select(choices[0]);
}
for (const button of document.querySelectorAll<HTMLButtonElement>('[data-cut]')) {
  button.addEventListener('click', () => {
    const modal = document.getElementById('cut-' + button.dataset.cut) as HTMLDialogElement;
    modal.showModal();
    modal.addEventListener('close', () => button.focus({ preventScroll: true }), { once:true });
  });
}
