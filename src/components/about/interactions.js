(() => {
  'use strict';
  const one = s => document.querySelector(s);
  const list = s => [...document.querySelectorAll(s)];
  const byId = id => document.getElementById(id);
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const sections = list('.jump a');
  const jump = one('.jump');
  const more = one('.jump-more');
  const bar = one('.anchor-bar');
  const head = byId('siteHeader');
  function menu(open) {
    more.setAttribute('aria-expanded', String(open));
    jump.classList.toggle('expanded', open);
  }
  more.addEventListener('click', () => menu(!jump.classList.contains('expanded')));
  bar.addEventListener('focusout', event => {
    if (!bar.contains(event.relatedTarget)) menu(false);
  });
  sections.forEach(a => a.addEventListener('click', () => menu(false)));
  function activeChapter() {
    const top = head.getBoundingClientRect().bottom + bar.offsetHeight + 54;
    let active = sections[0];
    for (const a of sections) if (one(a.hash).getBoundingClientRect().top <= top) active = a;
    if (active.hasAttribute('aria-current')) return;
    sections.forEach(a => a.removeAttribute('aria-current'));
    active.setAttribute('aria-current', 'location');
    jump.scrollTo({left:active.offsetLeft - jump.clientWidth/2 + active.offsetWidth/2,behavior:reduced.matches?'instant':'smooth'});
  }
  let pending = false;
  addEventListener('scroll', () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending=false;activeChapter(); });
  }, {passive:true});
  addEventListener('resize', () => {menu(false);activeChapter()});
  activeChapter();
  function showParts() {
    if (location.hash === '#parts') byId('parts').open = true;
  }
  addEventListener('hashchange', showParts);
  showParts();
  const tabs = list('[data-faq-tab]');
  function tab(key) {
    for (const button of tabs) {
      const selected = button.dataset.faqTab === key;
      button.classList.toggle('on', selected);
      button.setAttribute('aria-pressed', String(selected));
    }
    list('[data-faq-panel]').forEach(panel => panel.hidden = panel.dataset.faqPanel !== key);
  }
  tabs.forEach(b => b.addEventListener('click', () => tab(b.dataset.faqTab)));
  tab(tabs[0].dataset.faqTab);
  const filters = list('.filters button');
  filters.forEach(button => button.addEventListener('click', () => {
    const group = button.dataset.show;
    filters.forEach(b => b.setAttribute('aria-pressed', String(b===button)));
    one('.floor').dataset.active = group;
    list('.floor .tile').forEach(item => item.hidden = group !== '00' && item.dataset.group !== group);
  }));
  const dialog=one('.photo-dialog');
  const holder=one('.light-image');
  let batch=[], now=0, origin=null, startX=0;
  function show(index) {
    now=(index+batch.length)%batch.length;
    const current=batch[now];
    const img=new Image();
    img.alt=current.querySelector('img').alt;
    img.decoding='async';
    img.src=current.dataset.full;
    holder.replaceChildren(img);
    byId('gallery-title').textContent=current.parentElement.querySelector('figcaption span').textContent;
    byId('gallery-no').textContent=[now+1,batch.length].map(n=>String(n).padStart(2,'0')).join(' / ');
  }
  list('button[data-full]').forEach(b=>b.addEventListener('click',()=>{
    origin=b;
    batch=list('button[data-full]').filter(item=>item.dataset.gallery===b.dataset.gallery && !item.parentElement.hidden);
    show(batch.indexOf(b));
    dialog.showModal();
    one('[data-view="close"]').focus({preventScroll:true});
  }));
  one('[data-view="close"]').addEventListener('click',()=>dialog.close());
  one('[data-view="prev"]').addEventListener('click',()=>show(now-1));
  one('[data-view="next"]').addEventListener('click',()=>show(now+1));
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>{holder.replaceChildren();origin?.focus({preventScroll:true})});
  holder.addEventListener('touchstart',event=>{startX=event.changedTouches[0].clientX},{passive:true});
  holder.addEventListener('touchend',event=>{
    const dx=event.changedTouches[0].clientX-startX;
    if(Math.abs(dx)>50) show(now+(dx>0?-1:1));
  },{passive:true});
  document.addEventListener('keydown', e=>{
    if(e.key==='Escape'){
      if(dialog.open){e.preventDefault();dialog.close()}
      if(jump.classList.contains('expanded')){menu(false);more.focus()}
      one('.tour-stage-wrap').classList.remove('expanded');
    }
    if(!dialog.open) return;
    if(e.key==='ArrowRight')show(now+1);
    if(e.key==='ArrowLeft')show(now-1);
  });

  // Viewer code and each panorama are only fetched after explicit activation.
  const film=byId('fodderaxTour360'), scenes=JSON.parse(film.dataset.scenes);
  const stage=one('.tour-stage-wrap'), still=one('#factory .fallback');
  const tiles=list('[data-scene-idx]'), pano=byId('panoViewer');
  const loaded=new Map();

  function script(url){
    if(!loaded.has(url)) loaded.set(url,new Promise((ok,fail)=>{
      const tag=document.createElement('script');
      tag.src=url; tag.onload=ok; tag.onerror=()=>{loaded.delete(url); fail(new Error(url))};
      document.head.append(tag);
    }));
    return loaded.get(url);
  }
  let player, active=0, ticket=0, auto=false, observing=true, timer, resource, request;
  const spinner=byId('panoLoading');
  function mode(name){stage.dataset.mode=name;spinner.hidden=name!=='loading'}
  function rotate(on){
    auto=on;
    byId('panoRotate').classList.toggle('on',auto);
    byId('panoRotate').setAttribute('aria-pressed',String(auto));
    byId('panoRotateLabel').textContent=auto?'Pause':'Rotate';
    if(!player)return;
    if(auto && observing)player.startAutoRotate(-2);
    else player.stopAutoRotate();
  }
  function release(){
    clearTimeout(timer);
    request?.abort();request=null;
    if(resource) URL.revokeObjectURL(resource);
    resource=null;
  }
  function destroy(){
    release();
    player?.destroy();
    player=null;
    pano.replaceChildren();
  }
  async function openScene(next) {
    const id=++ticket;
    destroy();
    active=(next+scenes.length)%scenes.length;
    const s=scenes[active];
    tiles.forEach((el,i)=>{el.classList.toggle('on',i===active);el.setAttribute('aria-pressed',String(i===active))});
    byId('panoCounter').textContent=s.num+' / 05';
    byId('panoTitle').textContent=s.title;
    still.src=s.thumb;
    byId('panoDragHint').classList.remove('gone');
    mode('loading');
    if(!byId('panoStyle')){
      const css=document.createElement('link');
      css.rel='stylesheet';css.id='panoStyle';css.href=film.dataset.vendor+'pannellum.css';
      document.head.append(css);
    }
    function fail(){
      if(id!==ticket)return;
      ++ticket;
      destroy();
      mode('still');
    }
    timer=setTimeout(fail,18000);
    try{
      request=new AbortController();
      const [,response]=await Promise.all([
        script(film.dataset.vendor+'pannellum.js'),
        fetch(s.pano,{signal:request.signal})
      ]);
      if(!response.ok)return fail();
      const data=await response.blob();
      if(id!==ticket)return;
      resource=URL.createObjectURL(data);
      player=window.pannellum.viewer(pano,{
        type:'equirectangular',panorama:resource,yaw:s.yaw,pitch:s.pitch,hfov:s.hfov,minPitch:s.minPitch,maxPitch:65,
        minHfov:52,maxHfov:112,autoLoad:true,showControls:false,mouseZoom:'fullscreenonly',keyboardZoom:true,draggable:true,friction:.14,
      });
      player.on('error',fail);
      player.on('load',()=>{
        if(id!==ticket)return;
        release();mode('live');rotate(auto);
        player.resize();
      });
      const touched=()=>{byId('panoDragHint').classList.add('gone');rotate(false)};
      player.on('mousedown',touched);
      player.on('touchstart',touched);
    }catch{fail()}
  }
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{
      observing=entry.isIntersecting;
      if(player && auto && stage.dataset.mode==='live')rotate(true);
    }).observe(stage);
  }
  if('ResizeObserver' in window) new ResizeObserver(()=>player?.resize()).observe(stage);
  one('.tour-start').onclick=()=>openScene(active);
  tiles.forEach((el,i)=>el.addEventListener('click',()=>{if(i!==active || !player) openScene(i)}));
  byId('panoPrev').onclick=()=>openScene(active-1);
  byId('panoNext').onclick=()=>openScene(active+1);
  byId('panoRotate').onclick=()=>rotate(!auto);
  byId('panoZoomIn').onclick=()=>player?.setHfov(Math.max(52,player.getHfov()-12));
  byId('panoZoomOut').onclick=()=>player?.setHfov(Math.min(112,player.getHfov()+12));
  byId('panoReset').onclick=()=>{
    const s=scenes[active];rotate(false);
    player?.lookAt(s.pitch,s.yaw,s.hfov,reduced.matches?0:450);
  };
  byId('panoFullscreen').onclick=async()=>{
    if(document.fullscreenElement)return document.exitFullscreen();
    if(document.fullscreenEnabled && stage.requestFullscreen){
      try{await stage.requestFullscreen();return}catch{}
    }
    stage.classList.toggle('expanded');
  };
})();
