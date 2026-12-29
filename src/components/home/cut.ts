import cameras from './cameras.json';

const mill = document.querySelector<HTMLElement>('#mill')!;
const pin = mill.querySelector<HTMLElement>('.pin-yard')!;
const plate = mill.querySelector<HTMLElement>('.yard')!;
const wall = mill.querySelector<HTMLElement>('.wall')!;
const depth = mill.querySelector<HTMLElement>('.wall-depth')!;
const splitter = mill.querySelector<HTMLButtonElement>('.splitter')!;
const intro = mill.querySelector<HTMLElement>('.intro')!;
const target = mill.querySelector<HTMLElement>('.die-target')!;
const end = mill.querySelector<HTMLAnchorElement>('.process-link')!;
const mixer = mill.querySelector<HTMLElement>('.mix-target')!;
const mixerTitle = mill.querySelector<HTMLElement>('.mix-copy')!;
const mark = mill.querySelector<HTMLElement>('.mark')!;
const seam = mill.querySelector<HTMLElement>('.seam')!;
const compact = matchMedia('(max-aspect-ratio:7/10)');
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const clamp = (t: number) => Math.min(1, Math.max(0, t));
const smooth = (x: number) => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};
const pct = (x: number) => 100 * x + '%';
const fitCopy = !mill.matches(':lang(en)');
let compactZoom = 0.343,
  span = 0,
  progress = -1,
  raf = 0,
  offset = 0,
  limit = 0,
  width = 0,
  height = 0,
  cx = 0,
  cy = 0;
let drag: { start: number; y: number; t: number; destination: number; moved: boolean } | undefined;

function render() {
  raf = 0;
  if (!span) return;
  const raw = clamp((scrollY - offset) / span);
  const t = reduced.matches ? Number(raw >= 0.5) : raw;
  if (progress === t) return;
  progress = t;
  const c = compact.matches ? cameras.portrait : cameras.land;
  const top = c.right[0],
    bottom = c.right[4];
  // Sample the leading edge against each floor beam, in source coordinates.
  const polygon = ['100% 0', '100% 100%'];
  const start = 0.27;
  const cuts = c.left.slice(1).map((_, i) => start + (1 - start) * smooth((t - i * 0.097) / 0.699));
  const y = (i: number, x: number) => c.left[i] + (c.right[i] - c.left[i]) * x;
  for (let i = 3; i >= 0; i--) {
    const x = cuts[i];
    for (const j of [i + 1, i]) polygon.push(pct(x) + ' ' + pct((y(j, x) - top) / (bottom - top)));
  }
  depth.style.clipPath = wall.style.clipPath = 'polygon(' + polygon.join(',') + ')';
  depth.style.opacity = String(clamp((1 - t) * 18));
  const x = (c.x + (c.r - c.x) * cuts[1]) / c.w,
    sy = y(0, start) / c.h;
  const f = smooth((t - 0.1) / 0.85),
    zoom = reduced.matches ? 1 : 1 + f * (compact.matches ? compactZoom : 0.151);
  const dx = (0.5 - c.die[0] / c.w) * width * (zoom - 1);
  const dy = (0.5 - (compact.matches ? 0.876 : 0.56)) * height * (zoom - 1);
  plate.style.transform = reduced.matches
    ? 'none'
    : 'translate3d(' + dx + 'px,' + dy + 'px,0) scale(' + zoom + ')';
  const handleHeight = (y(2, cuts[1]) - 7) / c.h;
  const handleX = cx + dx + (x - 0.5) * width * zoom;
  const handleY = cy + dy + (handleHeight - 0.5) * height * zoom;
  // Once fully opened the control stays just outside the right-hand column.
  splitter.style.transform = 'translate3d(' + Math.min(limit, handleX) + 'px,' + handleY + 'px,0)';
  if (splitter.getAttribute('aria-pressed') !== String(t > 0.5)) {
    splitter.setAttribute('aria-pressed', String(t > 0.5));
    splitter.title = splitter.ariaLabel = t > 0.5 ? splitter.dataset.reset! : splitter.dataset.open!;
  }
  seam.style.left = pct(x);
  seam.style.top = pct(sy);
  seam.style.height = pct((c.left[4] - y(0, start)) / c.h);
  seam.style.opacity = String(clamp(1 - t * 9));
  mark.style.opacity = String(1 - smooth((t - 0.035) / 0.13));
  const mix = smooth((t - 0.45) / 0.105) * (1 - smooth((t - 0.675) / 0.086));
  mixerTitle.style.opacity = String(mix);
  mixer.style.opacity = String(mix * smooth((t - 0.525) / 0.065));
  const showEnd = smooth((t - 0.76) / 0.16);
  target.style.pointerEvents = showEnd > 0.8 ? 'auto' : 'none';
  target.style.opacity = end.style.opacity = String(showEnd);
  const title = 1 - smooth((t - 0.185) / 0.26);
  intro.style.opacity = String(title);
  intro.inert = title < 0.15;
  end.inert = showEnd < 0.15;
}
function measure() {
  const c = compact.matches ? cameras.portrait : cameras.land;
  span = Math.max(1, (mill.offsetHeight - pin.offsetHeight) * 0.9);
  offset = mill.getBoundingClientRect().top + scrollY - Number.parseFloat(getComputedStyle(pin).top);
  limit = pin.clientWidth - 32;
  width = plate.offsetWidth;
  height = plate.offsetHeight;
  // In short portrait viewports, keep the upper beam below the final callout.
  // The camera zooms about 87.6% of the image height, as in render().
  if (fitCopy && compact.matches && height) {
    const beam = c.right[0] / c.h;
    const clearance = plate.offsetTop + beam * height - end.offsetTop - end.offsetHeight;
    const safeZoom = (clearance - pin.clientHeight * 0.023) / ((0.876 - beam) * height);
    compactZoom = Math.min(0.343, Math.max(0, safeZoom));
  }
  cx = plate.offsetLeft + width / 2;
  cy = plate.offsetTop + height / 2;
  Object.assign(wall.style, {
    left: pct(c.x / c.w),
    width: pct((c.r - c.x) / c.w),
    top: pct(c.right[0] / c.h),
    height: pct((c.right[4] - c.right[0]) / c.h),
  });
  depth.style.cssText = mark.style.cssText = wall.style.cssText;
  mark.style.clipPath = 'none';
  target.style.left = pct(c.die[0] / c.w);
  target.style.top = pct(c.die[1] / c.h);
  progress = -1;
  render();
}
function go(t: number, animate = false) {
  window.scrollTo({
    top: offset + clamp(t) * span,
    behavior: animate && !reduced.matches ? 'smooth' : 'instant',
  });
}
splitter.addEventListener('pointerdown', (e) => {
  if (e.button || !e.isPrimary) return;
  splitter.setPointerCapture(e.pointerId);
  drag = { start: e.clientX, y: e.clientY, t: progress, destination: progress, moved: false };
});
splitter.addEventListener('pointermove', (e) => {
  if (!drag || !e.isPrimary) return;
  const dx = e.clientX - drag.start;
  if (!drag.moved && Math.abs(dx) < Math.max(4, Math.abs(e.clientY - drag.y))) return;
  drag.moved = true;
  drag.destination = drag.t + dx / (width * (compact.matches ? 0.42 : 0.29));
  go(drag.destination);
});
splitter.onpointercancel = () => {
  drag = undefined;
};
splitter.onclick = (e) => {
  if (!drag?.moved || !e.detail) go(progress > 0.5 ? 0 : 1, true);
  drag = undefined;
};
splitter.onpointerup = () => {
  if (drag?.moved) go(drag.destination > 0.5 ? 1 : 0, true);
};
splitter.onkeydown = (e) => {
  if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) {
    e.preventDefault();
    go(['ArrowRight', 'End'].includes(e.key) ? 1 : 0, true);
  }
};
const observer = new ResizeObserver(measure);
for (const el of [pin, plate, mill]) observer.observe(el);
if (fitCopy) observer.observe(end);
window.addEventListener(
  'scroll',
  () => {
    if (!raf) raf = requestAnimationFrame(render);
  },
  { passive: true },
);
// ResizeObserver provides the first measurements after layout, before paint.
window.addEventListener('pageshow', event => { if (event.persisted) measure(); });
reduced.addEventListener('change', measure);

for (const link of mill.querySelectorAll<HTMLAnchorElement>('.jumpbar a, .jump-ranch')) {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    const previous = location.href;
    const top = scrollY;
    history.pushState(null, '', link.hash);
    // Cancel an unfinished smooth scroll if Back arrives during the jump.
    window.addEventListener('popstate', () => {
      if (location.href !== previous) return;
      window.scrollTo({ top, behavior: 'instant' });
      link.focus({ preventScroll: true });
      // Chromium can still deliver a pending compositor delta on the next frame.
      requestAnimationFrame(() => {
        if (location.href === previous && scrollY !== top) window.scrollTo({ top, behavior: 'instant' });
      });
    }, { once: true });
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'start' });
  });
}
