// Still pairs only. Never touch the film decoder or original media URLs.
export function preview(gallery:HTMLElement, items:HTMLAnchorElement[]) {
 const pause=gallery.querySelector<HTMLButtonElement>('[data-preview-toggle]')!;
 const motion=matchMedia('(prefers-reduced-motion:reduce)');
 const touch=matchMedia('(hover:none), (pointer:coarse)');
 const network=(navigator as Navigator & {connection?:EventTarget & {saveData:boolean;effectiveType:string}}).connection;
 const visible=new Set<HTMLAnchorElement>();
 let current:HTMLAnchorElement|undefined, requested:HTMLAnchorElement|undefined;
 let waiting=0, frame=0, paused=false;
 function refresh(){
   const staticMode=motion.matches||network?.saveData||/2g|3g/.test(network?.effectiveType||'');
   // Keep the full, localized button box when the connection changes.
   // visibility also removes the unavailable control from keyboard navigation.
   const visibility=staticMode?'hidden':'';
   if(pause.style.visibility!==visibility)pause.style.visibility=visibility;
   let next:HTMLAnchorElement|undefined;
   if(!paused&&!staticMode&&!document.hidden&&!document.querySelector('dialog[open],#quoteModal:not([hidden]),#searchOverlay:not([hidden]),#mobileDrawer:not(dialog):not([hidden])')){
     if(requested&&visible.has(requested)) next=requested;
     else if(touch.matches){
       let distance=innerHeight*.21;
       for(const item of items){
         if(!visible.has(item)) continue;
         const rect=item.getBoundingClientRect(), d=Math.abs(rect.top+rect.height/2-innerHeight/2);
         if(d<distance){distance=d;next=item}
       }
     }
   }
   if(current===next)return;
   clearTimeout(waiting);
   current?.classList.remove('previewing');
   current=next;
   if(!next)return;
   const item=next;
   waiting=window.setTimeout(async()=>{
     const img=item.querySelector<HTMLImageElement>('[data-still]')!;
     // Start the pending lazy request before decoding the first hover frame.
     img.loading='eager';
     img.hidden=false;
     try{await img.decode()}catch{return}
     if(current===item)item.classList.add('previewing');
   },touch.matches?260:120);
 }
 function schedule(){if(!frame) frame=requestAnimationFrame(()=>{frame=0;refresh()})}
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries){
   const el=e.target as HTMLAnchorElement;
   if(e.intersectionRatio>.38)visible.add(el);else visible.delete(el);
  }
  schedule();
 },{threshold:[0,.4,.7]});
 for(const item of items){
  observer.observe(item)
  const enter=()=>{requested=item;schedule()};
  const leave=()=>{if(requested===item)requested=undefined;schedule()};
  item.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')enter()});
  item.addEventListener('pointerleave',leave);
  item.addEventListener('focus',()=>{if(item.matches(':focus-visible'))enter()});
  item.addEventListener('blur',leave);
 }
 pause.addEventListener('click',()=>{
  paused=!paused;
  pause.setAttribute('aria-pressed',String(paused));
  pause.textContent=paused?pause.dataset.resume!:pause.dataset.pause!;
  if(pause.dataset.on)pause.title=paused?pause.dataset.on:pause.dataset.off!;
  refresh();
 });
 for(const layer of document.querySelectorAll('dialog,#quoteModal,#mobileDrawer,#searchOverlay'))
   new MutationObserver(schedule).observe(layer,{attributes:true,attributeFilter:['open','hidden']});
 network?.addEventListener('change',schedule);
 motion.addEventListener('change',schedule);
 document.addEventListener('visibilitychange',refresh);
 window.addEventListener('scroll',()=>{if(touch.matches&&visible.size)schedule()},{passive:true});
 refresh();
}
