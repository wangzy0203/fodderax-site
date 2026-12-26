const tour=document.querySelector<HTMLElement>('.tour')!;
const stage=tour.querySelector<HTMLElement>('.tour-canvas')!;
const tiles=[...tour.querySelectorAll<HTMLButtonElement>('[data-scene]')];
const start=tour.querySelector<HTMLButtonElement>('.start')!;
const poses=[[0,-2,100,-20],[-22,-2,100,-20],[0,0,100,-20],[-16,-3,98,-20],[-6,8,104,-16]];
let dependency:Promise<void>|undefined;
function loadViewer(){
  return dependency ||= new Promise((resolve,reject)=>{
    const css=document.createElement('link');
    css.rel='stylesheet'; css.href=tour.dataset.vendor+'pannellum.css';document.head.append(css);
    const script=document.createElement('script');
    script.src=tour.dataset.vendor+'pannellum.js';
    script.onload=()=>resolve(); script.onerror=reject;
    document.head.append(script);
  });
}
let active=0,sequence=0,viewer:any;
async function open(index:number){
  const token=++sequence;
  active=(index+tiles.length)%tiles.length;
  const tile=tiles[active];
  tiles.forEach(t=>t.setAttribute('aria-pressed',String(t===tile)));
  tour.querySelectorAll<HTMLElement>('[data-location]').forEach((el,i)=>el.hidden=i!==active);
  const still=start.querySelector('img')!;
  still.src=tile.querySelector('img')!.src; still.alt=tile.querySelector('img')!.alt;
  still.dataset.i18nAlt=tile.querySelector('img')!.dataset.i18nAlt!;
  start.hidden=false; stage.setAttribute('aria-busy','true');
  viewer?.destroy();viewer=null;
  const [yaw,pitch,hfov,minPitch]=poses[active];
  try{
    await loadViewer();
    if(token!==sequence)return;
    viewer=(window as any).pannellum.viewer(stage,{type:'equirectangular',panorama:tile.dataset.scene,
      yaw,pitch,hfov,minPitch,maxPitch:65,showControls:false,showFullscreenCtrl:false,autoLoad:true,mouseZoom:'fullscreenonly'});
    viewer.on('load',()=>{if(token===sequence){start.hidden=true;stage.removeAttribute('aria-busy')}});
    viewer.on('error',()=>{if(token===sequence){start.hidden=false;stage.removeAttribute('aria-busy')}});
  }catch{dependency=undefined;stage.removeAttribute('aria-busy')}
}
start.onclick=()=>open(active);
tiles.forEach((tile,i)=>tile.onclick=()=>open(i));
tour.querySelectorAll<HTMLButtonElement>('[data-view]').forEach(b=>b.onclick=()=>{
  const op=b.dataset.view;
  if(op==='prev'||op==='next')return open(active+(op==='prev'?-1:1));
  if(!viewer)return open(active);
  if(op==='reset')return viewer.lookAt(poses[active][1],poses[active][0],poses[active][2]);
  viewer.setHfov(Math.max(52,Math.min(112,viewer.getHfov()+(op==='zoomin'?-12:12))));
});
new ResizeObserver(()=>viewer?.resize()).observe(stage);
