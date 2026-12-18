type Press = {draw: (t:number, quality:number)=>void;dispose:()=>void};

export function bindRing(asset:string, useStill:()=>boolean) {
  const dialog=document.querySelector<HTMLDialogElement>('#ring-view')!;
  const button=dialog.querySelector('button')!;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let opener:HTMLElement, savedY=0, request=0, generation=0;
  let press:Press|undefined, canvas:HTMLCanvasElement|undefined;
  let outside=false, previous=0, seconds=0, quality=1, slow=0;

  function stop() {
    ++generation;
    cancelAnimationFrame(request);
    previous=request=0;
    const instance=press;
    press=undefined;
    canvas?.remove();
    canvas=undefined;
    instance?.dispose();
    dialog.toggleAttribute("data-static",dialog.open);
  }
  function frame(now:number){
    if (!dialog.open || !press || document.hidden) return;
    const dt=previous ? (now-previous)/1000 : 0;
    previous=now;
    seconds+=Math.min(dt,.075);
    if(dt>0)slow=Math.max(0,slow+(dt>.048?1:-.5));
    if(slow>10)quality=.74;
    if(slow>30 && dt>.12)return stop();
    try{
      press.draw(seconds,quality);
      request=requestAnimationFrame(frame);
    }catch{stop()}
  }
  async function start(){
    stop();
    if(!dialog.open||document.hidden||useStill())return;
    dialog.removeAttribute("data-static");
    const id=generation;
    try {
      const mod=await import(/* @vite-ignore */ asset+'index.js');
      if(id!==generation || !dialog.open || useStill())return;
      canvas=document.createElement('canvas');
      canvas.setAttribute('role','img');
      canvas.setAttribute('aria-label','Looping close-up of a ring-die pellet mill cutaway');
      const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,failIfMajorPerformanceCaveat:true,powerPreference:'low-power'});
      if(!gl)return stop();
      canvas.addEventListener('webglcontextlost',()=>{if(id===generation)stop()},{once:true});
      press=mod.closeUp(canvas,gl);
      dialog.prepend(canvas);
      frame(performance.now());
    }catch{stop()}
  }
  function dismiss(){
    if(!dialog.open)return;
    stop();
    dialog.close();
    dialog.removeAttribute("data-static");
    opener.focus({preventScroll:true});
    window.scrollTo({top:savedY,behavior:'instant'});
  }
  // Backdrop events are retargeted to the native dialog. Require both ends
  // on the mask and consume the click before removing the top layer.
  const offImage=(ev:MouseEvent)=>{
    const b=dialog.getBoundingClientRect();
    return ev.target===dialog && (ev.clientX<b.left||ev.clientX>b.right||ev.clientY<b.top||ev.clientY>b.bottom);
  };
  dialog.addEventListener('pointerdown',e=>{outside=e.isPrimary && e.button===0 && offImage(e)});
  dialog.addEventListener('pointerup',e=>{outside=outside&&offImage(e)});
  dialog.addEventListener('pointercancel',()=>{outside=false});
  dialog.addEventListener('click',e=>{
    e.stopPropagation();
    if(outside && offImage(e))dismiss();
    outside=false;
  });
  button.addEventListener('click',dismiss);
  dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
  motion.addEventListener('change',()=>{if(dialog.open)void start()});
  document.addEventListener('visibilitychange',()=>{if(dialog.open)void start()});
  window.addEventListener('pagehide',stop);
  window.addEventListener('pageshow',()=>{if(dialog.open)void start()});
  return (el:HTMLElement)=>{
    if(dialog.open)return;
    opener=el;
    savedY=scrollY;
    seconds=slow=0;
    quality=1;
    outside=false;
    dialog.showModal();
    button.focus({preventScroll:true});
    void start();
  }
}
