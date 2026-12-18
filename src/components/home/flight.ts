import {bindRing} from './ring';
import content from './content.json';

type Render = (p: number, flat: number, time: number, angle: number, quality: number) => number[];
const section = document.querySelector<HTMLElement>('#mill')!;
const get = <T extends HTMLElement = HTMLElement>(s: string) => section.querySelector<T>(s)!;
const all = (s: string) => Array.from(section.querySelectorAll<HTMLButtonElement>(s));
const flight = get('.flight'),
  canvas = get<HTMLCanvasElement>('canvas'),
  poster = get<HTMLImageElement>('picture img');
const pin = get('.pin'),
  close = get('.close-flight'),
  run = get('[data-run]'),
  inspect = get('.inspect');
const steps = all('.steps button'),
  plans = all('[data-choice]'),
  cards = all('[data-frame]');
const stage = content.layoutStage,
  labels = content.controls,
  asset = section.dataset.path!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover:hover) and (pointer:fine) and (min-width:981px)');
const nav = navigator as Navigator & {
  connection?: { saveData: boolean; effectiveType: string };
  deviceMemory?: number;
};
const lite =
  nav.connection?.saveData ||
  /2g/.test(nav.connection?.effectiveType || '') ||
  (nav.deviceMemory || 8) <= 2 ||
  nav.hardwareConcurrency <= 2;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const overlay =
  'dialog[open],#quoteModal:not([hidden]),#mobileDrawer:not([hidden]),#searchOverlay:not([hidden])';

// Key times in seconds. A repeated stop holds the camera while machinery runs.
// Every explicit selection cuts directly to its chapter, independent of scroll.
const shots = [
  [0, 0.63],
  [1.55, 1],
  [3.25, 1],
  [5, 1.48],
  [6.65, 2],
  [9.75, 2],
  [11.4, 2.54],
  [12.8, 3],
  [14.1, 3],
  [16.55, 4],
  [21.35, 4],
  [22.3, 4.22],
  [24.15, 5],
  [26, 5],
  [27.8, 5.47],
];
const cues = [0, 0, 6.65, 12.8, 16.55, 24.15];
const end = shots[shots.length - 1][0];
function travel(t: number) {
  const i = shots.findIndex(([at]) => at >= t);
  if (i <= 0) return shots[0][1];
  const [a, x] = shots[i - 1],
    [b, y] = shots[i];
  return x + ((y - x) * (t - a)) / (b - a);
}
let mode: 'home' | 'tour' | 'die' | 'plans' = 'home';
let layout = 0,
  angle = 0,
  p = 0,
  t = 0,
  clock = 3.12,
  ambient = 4.73,
  paused = false,
  ambientPaused = false;
let origin: HTMLElement | undefined,
  returnY = 0;
let visible = false,
  covered = false,
  loading = false,
  failed = false;
let render: Render | undefined,
  frame = 0,
  last = 0,
  slow = 0,
  quality = 1,
  previousUI = '';
const live = () => !!render && !reduced.matches && !failed;
const focus = (button: HTMLElement) => button.focus({ preventScroll: true });
function request() {
  if (!frame && visible && !covered && !document.hidden) frame = requestAnimationFrame(draw);
}
function resetTime() {
  last = 0;
  request();
}
function freeze() {
  if (frame) cancelAnimationFrame(frame);
  frame = last = 0;
  release();
}
function fallback() {
  failed = true;
  render = undefined;
  resetTime();
}
async function boot() {
  if (loading || failed || lite || reduced.matches || !visible || document.hidden || covered) return;
  loading = true;
  try {
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: true,
      powerPreference: 'low-power',
      failIfMajorPerformanceCaveat: true,
    });
    if (!gl) return fallback();
    const mod = await import(/* @vite-ignore */ asset + 'index.js');
    const view = await mod.start(canvas, gl);
    if (!failed) render = view;
    resetTime();
  } catch {
    fallback();
  }
}
function showStill(i: number) {
  const key = matchMedia('(max-aspect-ratio:7/10)').matches
    ? 'm'
    : matchMedia('(max-aspect-ratio:5/4)').matches
      ? 't'
      : 'd';
  const url = asset + key + i + '.webp';
  if (!i && get('picture').querySelector('source')) return;
  if (poster.getAttribute('src') === url) return;
  get('picture')
    .querySelectorAll('source')
    .forEach((el) => el.remove());
  poster.src = url;
}
function describe() {
  const stop = mode === 'home' ? 0 : mode === 'plans' ? 5 : p < 1.57 ? 1 : p < 2.52 ? 2 : p < 4.61 ? 3 : 4;
  const macro = p > 3.49 && p < 4.61;
  const still = stop === 5 ? 6 + layout : !stop && layout ? 8 : macro ? 4 : [0, 1, 2, 3, 5][stop];
  const id = [mode, stop, still, live(), paused, layout].join('/');
  if (!live()) showStill(still);
  if (id === previousUI) return;
  previousUI = id;
  section.dataset.stop = String(stop);
  section.dataset.mode = mode;
  section.dataset.layout = layout ? 'flat' : 'tower';
  section.toggleAttribute('data-ready', live());
  canvas.setAttribute('aria-hidden', String(!live()));
  poster.alt = macro
    ? stage.pelletDialog.fallbackAlt
    : stop === 5 || (!stop && layout)
      ? stage.layouts[layout ? 'flat' : 'tower'].fallbackAlt
      : !stop
        ? content.hero.media.cutawayAlt
        : content.products.items[[0, 0, 1, 2, 4][stop]].name;
  canvas.setAttribute('aria-label', poster.alt);
  const losingFocus =
    cards.some((c, i) => i !== stop && c.contains(document.activeElement)) ||
    (macro && document.activeElement === inspect);
  cards.forEach((c, i) => (c.hidden = i !== stop));
  steps.forEach((b, i) => (b.ariaPressed = String(i + 1 === stop)));
  plans.forEach((b, i) => (b.ariaPressed = String(i === layout)));
  get('.track').hidden = !stop || stop === 5;
  inspect.hidden = macro;
  get('.compare').hidden = !!stop;
  get('.plan-detail').hidden = stop !== 5;
  close.hidden = !stop;
  pin.hidden = stop !== 0 && stop !== 5;
  if ((!live() || stop === 5) && run === document.activeElement) focus(stop ? close : get('[data-tour]'));
  run.hidden = !live() || stop === 5;
  run.toggleAttribute('data-paused', paused);
  run.ariaLabel = run.title = paused ? labels.play : labels.pause;
  flight.style.setProperty('--progress', clamp((stop - 1) / 3, 0, 1) * 100 + '%');
  if (losingFocus && steps[stop - 1]) focus(steps[stop - 1]);
}
function positionPin(point?: number[]) {
  if (mode !== 'home' && mode !== 'plans') return;
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  let [x, y] = point || [];
  if (!point) {
    const key = poster.currentSrc.split('/').pop()?.[0] || 'm';
    const [a, b, ratio] = mode === 'plans'
      ? key==='d' ? [48,layout?74.5:56.4,1440/772]
        : key==='t' ? [46,layout?71.5:56,900/910] : [47,layout?63.4:54.1,390/732]
      :
      key === 'd'
        ? [layout ? 67.4 : 63, layout ? 60.4 : 54.8, 1440 / 772]
        : key === 't'
          ? [layout ? 46.2 : 44.7, layout ? 64.4 : 59.7, 900 / 910]
          : [layout ? 46.3 : 42, layout ? 60 : 58.8, 390 / 732];
    x = 50 + (a - 50) * Math.min(1, (ratio * h) / w);
    y = 50 + (b - 50) * Math.min(1, w / ratio / h);
  }
  const dx = clamp(w * 0.139, 57, 121);
  pin.style.setProperty('--hit',clamp(w*(mode==='plans'?.067:.087),52,116)+'px');
  pin.style.left = (x * w) / 100 + dx + 'px';
  pin.style.top = (y * h) / 100 + 'px';
  pin.style.setProperty('--leader', dx - 20 + 'px');
}
let lastPin = '';
function draw(now: number) {
  frame = 0;
  const delta = last ? (now - last) / 1000 : 0;
  last = now;
  const dt = Math.min(0.075, delta);
  if (live() && !paused) {
    if (mode === 'home') ambient += dt;
    if (mode === 'tour' || mode === 'die') clock += dt;
    if (mode === 'tour') {
      t = Math.min(end, t + dt);
      p = travel(t);
      if (t === end) paused = true;
    }
  }
  let point: number[] | undefined;
  if (live()) {
    try {
      const overview = mode === 'home' || mode === 'plans';
      const start = performance.now();
      point = render!(p, overview ? layout : 0, mode === 'home' ? ambient : clock, angle, quality);
      // Slow compositor scheduling also occurs in healthy embedded tabs.
      // Lower detail only for sustained expensive submissions on this canvas.
      if (delta > 0 && delta < 0.25) {
        const cost = performance.now() - start;
        slow = clamp(slow + (cost > 29 && delta > 0.043 ? 1 : -0.5), 0, 32);
        if (slow >= 12) quality = 0.76;
        if (slow >= 32) return fallback();
      }
    } catch {
      return fallback();
    }
  }
  describe();
  const key = [mode, layout, angle, live(), canvas.clientWidth, canvas.clientHeight].join('/');
  if (lastPin !== key) {
    lastPin = key;
    positionPin(point);
  }
  if (live() && !paused && mode !== 'plans') request();
  else last = 0;
}
function enter(el: HTMLElement, i: number) {
  if (mode === 'home') {
    origin = el;
    returnY = scrollY;
    ambientPaused = paused;
    section.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  release();
  angle = 0;
  paused = false;
  mode = i === 6 ? 'plans' : i === 4 ? 'die' : 'tour';
  p = i === 0 ? 0.63 : i;
  t = cues[i] || 0;
  clock = i === 4 ? 1.2 : 3.12;
  if (!live() && !i) p = 1;
  describe();
  if (mode === 'plans') focus(plans[layout]);
  else if (el !== get('[data-next]') && !steps.some((b) => b === el)) focus(close);
  resetTime();
}
function leave() {
  if (!origin) return;
  release();
  mode = 'home';
  paused = ambientPaused;
  p = angle = 0;
  describe();
  focus(origin);
  origin = undefined;
  window.scrollTo({ top: returnY, behavior: 'instant' });
  resetTime();
}
function choose(i: number) {
  release();
  layout = i;
  describe();
  request();
}
const showRing = bindRing(asset,()=>!!lite || reduced.matches || failed);
for(const el of all('[data-ring]')) el.addEventListener('click',()=>{
  release();
  showRing(el);
});
for (const el of all('[data-to],[data-tour]')) {
  el.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    enter(el, Number(el.dataset.to || 0));
  });
}
plans.forEach((b, i) => b.addEventListener('click', () => choose(i)));
close.addEventListener('click', leave);
run.addEventListener('click', () => {
  if (mode === 'tour' && t === end) {
    t = 0;
    p = travel(0);
  }
  paused = !paused;
  describe();
  resetTime();
});
function step(d: number) {
  const i = p < 1.57 ? 1 : p < 2.52 ? 2 : p < 3.49 ? 3 : p < 4.61 ? 4 : 5;
  enter(get('[data-next]'), ((i + d + 4) % 5) + 1);
}
get('[data-next]').addEventListener('click', () => step(1));
for (const link of all('.jumpbar a'))
  link.addEventListener('click', (ev) => {
    if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
    ev.preventDefault();
    const hash = link.getAttribute('href')!;
    history.pushState(null, '', hash);
    const destination = document.querySelector<HTMLElement>(hash)!;
    destination.scrollIntoView({ behavior: 'instant', block: 'start' });
    destination.tabIndex = -1;
    focus(destination);
  });

// Only an explicit mouse drag in comparison mode can change yaw.
// Accumulate deltas, so reversing at either limit responds on the first move.
let pointer: number | null = null,
  previousX = 0;
function release() {
  const id = pointer;
  pointer = null;
  if (id !== null && canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
}
function rotate(dx: number) {
  angle = clamp(angle + dx, -11, 11);
  request();
}
canvas.addEventListener('pointerdown', (e) => {
  if (mode !== 'plans' || !fine.matches || !live() || e.pointerType !== 'mouse' || e.button !== 0) return;
  pointer = e.pointerId;
  previousX = e.clientX;
  canvas.setPointerCapture(pointer);
});
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerId !== pointer) return;
  const r = canvas.getBoundingClientRect();
  if (
    !(e.buttons & 1) ||
    e.clientX <= r.left ||
    e.clientX >= r.right ||
    e.clientY <= r.top ||
    e.clientY >= r.bottom
  )
    return release();
  rotate((e.clientX - previousX) * 0.1);
  previousX = e.clientX;
});
for (const event of ['pointerup', 'pointercancel', 'lostpointercapture', 'pointerleave'])
  canvas.addEventListener(event, release);
window.addEventListener('blur', release);
fine.addEventListener('change', () => {
  release();
  angle = 0;
  request();
});
flight.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey || mode === 'home') return;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    const d = e.key === 'ArrowLeft' ? -1 : 1;
    if (mode !== 'plans') step(d);
    else if (e.shiftKey && fine.matches && live()) rotate(3 * d);
    else {
      choose(1 - layout);
      focus(plans[layout]);
    }
  }
});
document.addEventListener('keydown', (e) => {
  if (
    e.key === 'Escape' &&
    origin &&
    visible &&
    !covered &&
    !e.defaultPrevented &&
    !document.querySelector(overlay)
  )
    leave();
});
function sync() {
  covered = !!document.querySelector(overlay);
  if (!visible || document.hidden || covered) return freeze();
  resetTime();
  void boot();
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  document.documentElement.classList.toggle('in-mill', visible);
  sync();
}).observe(get('.hangar'));
new ResizeObserver(() => {
  release();
  resetTime();
}).observe(flight);
const layers = new MutationObserver(sync);
for (const el of document.querySelectorAll('dialog,#quoteModal,#mobileDrawer,#searchOverlay'))
  layers.observe(el, { attributes: true, attributeFilter: ['open', 'hidden'] });
poster.addEventListener('load', () => {
  if (!live()) positionPin();
});
document.addEventListener('visibilitychange', sync);
reduced.addEventListener('change', () => {
  release();
  angle = 0;
  if (reduced.matches && mode === 'tour') {
    p = p < 1.57 ? 1 : p < 2.52 ? 2 : p < 3.49 ? 3 : p < 4.61 ? 4 : 5;
    t = cues[p];
  }
  sync();
});
canvas.addEventListener('webglcontextlost', fallback);

// The original second-stage bookmark opens the existing comparison in place.
function layoutBookmark(){
 if(location.hash==='#solutions' && mode==='home' && !document.querySelector(overlay))enter(get('.compare'),6);
}
window.addEventListener('hashchange',layoutBookmark);
window.addEventListener('pageshow',layoutBookmark,{once:true});
