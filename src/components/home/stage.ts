import { type Layout } from './line';

interface Line {
  setLayout: (v: Layout) => void;
  destroy: () => void;
}
interface Mill {
  reset?: () => void;
  play: () => void;
  pause: () => void;
  destroy: () => void;
}
interface Scene {
  mountLayout: (el: HTMLElement, opts: { layout: Layout; onPellet: () => void }) => Line | Promise<Line>;
  mountPellet: (el: HTMLElement) => Mill | Promise<Mill>;
}
const stage = document.querySelector<HTMLElement>('#solutions')!;
const overview = stage.querySelector<HTMLElement>('#layout-view')!;
const detail = stage.querySelector<HTMLDialogElement>('dialog')!;
const cut = stage.querySelector<HTMLElement>('#pellet-view')!;
const trigger = stage.querySelector<HTMLButtonElement>('.open-die')!;
const close = stage.querySelector<HTMLButtonElement>('.close-die')!;
const tabs = stage.querySelectorAll<HTMLButtonElement>('[data-choice]');
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
let scene: Scene, line: Line, pellet: Mill | undefined;
let choice: Layout = 'tower',
  origin: HTMLElement,
  scroll = 0;
let closing = false;
let mounting = false;
const motion = detail.querySelector<HTMLButtonElement>('[data-motion]');
const reset = detail.querySelector<HTMLButtonElement>('[data-reset-view]');
let paused = reduced.matches;
if (motion) motion.onclick = () => {
  paused = !paused;
  syncPlayback();
};
if (reset) reset.onclick = () => {
  // Reuse the context, geometry and shaders already owned by the renderer.
  pellet?.reset?.();
  syncPlayback();
};
function syncPlayback() {
  if (motion) {
    motion.dataset.paused = String(paused);
    motion.ariaLabel = paused ? motion.dataset.play! : motion.dataset.pause!;
    motion.hidden = !!cut.querySelector('[data-fallback]');
  }
  if (detail.open && !closing && !document.hidden && !(motion ? paused : reduced.matches)) pellet?.play();
  else pellet?.pause();
}
overview.addEventListener('pointerdown', (e) => {
  detail.style.transformOrigin = e.clientX + 'px ' + e.clientY + 'px';
});
trigger.addEventListener('click', () => {
  detail.style.transformOrigin = '50% 76%';
});
// A frame boundary lets input and dialog painting finish before optional
// WebGL work. On Safari use a new task after the animation frame.
function afterPaint(work: () => void) {
  requestAnimationFrame(() => {
    if ('requestIdleCallback' in window) requestIdleCallback(work, { timeout: 100 });
    else setTimeout(work, 0);
  });
}
function open() {
  if (detail.open || !scene || closing) return;
  origin =
    overview.contains(document.activeElement) && document.activeElement instanceof HTMLElement
      ? document.activeElement
      : trigger;
  scroll = scrollY;
  detail.showModal();
  document.documentElement.classList.add('in-mill');
  close.focus({ preventScroll: true });
  syncPlayback();
  if (!pellet) afterPaint(async () => {
    if (!detail.open || closing || pellet || mounting) return;
    mounting = true;
    try {
      pellet = await scene.mountPellet(cut);
      syncPlayback();
    } finally {
      mounting = false;
    }
  });
}
function leave() {
  if (detail.open) return;
  syncPlayback();
  document.documentElement.classList.remove('in-mill');
  origin.focus({ preventScroll: true });
  if (scrollY !== scroll) window.scrollTo({ top: scroll, behavior: 'instant' });
}
detail.onclose = leave;
async function dismiss() {
  if (closing || !detail.open) return;
  closing = true;
  syncPlayback();
  const exit = detail.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 140,
    easing: 'cubic-bezier(.4,0,.75,.55)',
    fill: 'forwards',
  });
  try {
    await exit.finished;
  } finally {
    detail.close();
    exit.cancel();
    closing = false;
  }
}
detail.oncancel = (event) => {
  event.preventDefault();
  void dismiss();
};
close.onclick = dismiss;
trigger.onclick = open;
// A backdrop event targets the dialog, as can a drag ending outside its panel.
function onMask(event: MouseEvent) {
  if (event.target !== detail) return false;
  const box = detail.getBoundingClientRect();
  return (event.clientX < box.left || event.clientX >= box.right ||
     event.clientY < box.top || event.clientY >= box.bottom);
}
let maskPointer: number | undefined;
let releasedOnMask = false;
detail.addEventListener('pointerdown', (event) => {
  releasedOnMask = false;
  maskPointer = event.isPrimary && event.button === 0 && onMask(event) ? event.pointerId : undefined;
});
detail.addEventListener('pointerup', (event) => {
  releasedOnMask = event.pointerId === maskPointer && onMask(event);
  maskPointer = undefined;
});
detail.addEventListener('pointercancel', () => {
  maskPointer = undefined;
  releasedOnMask = false;
});
detail.addEventListener('click', (event) => {
  if (releasedOnMask && onMask(event)) void dismiss();
  releasedOnMask = false;
});
reduced.addEventListener('change', () => { paused = reduced.matches; syncPlayback(); });
document.addEventListener('visibilitychange', syncPlayback);
tabs.forEach(
  (tab) =>
    (tab.onclick = () => {
      choice = tab.dataset.choice as Layout;
      tabs.forEach((t) => t.setAttribute('aria-pressed', String(tab === t)));
      line?.setLayout(choice);
    }),
);
// Serve the same camera's local still if the optional renderer cannot load.
function staticScene(): Scene {
  const poster = (el: HTMLElement, name: string) => {
    const url = new URL(stage.dataset.module!, document.baseURI);
    const pic = document.createElement('picture');
    const source = document.createElement('source');
    const img = new Image();
    pic.dataset.fallback = '';
    source.media = '(max-aspect-ratio: 1/1)';
    source.srcset = new URL(name + '-p.webp', url).href;
    img.decoding = 'async';
    img.loading = 'lazy';
    img.width = 1620;
    img.height = 900;
    img.src = new URL(name + '.webp', url).href;
    img.alt =
      name === 'press' ? cut.dataset.alt! : stage.querySelector<HTMLElement>('[data-choice="'+name+'"]')!.dataset.alt!;
    img.style.cssText = 'width:100%;height:100%;object-fit:contain;';
    pic.append(source, img);
    el.replaceChildren(pic);
  };
  return {
    mountLayout(el, { layout }) {
      poster(el, layout);
      return { setLayout: (v) => poster(el, v), destroy: () => el.replaceChildren() };
    },
    mountPellet(el) {
      poster(el, 'press');
      return { play() {}, pause() {}, destroy: () => el.replaceChildren() };
    },
  };
}
const lazy = new IntersectionObserver(
  async (entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    lazy.disconnect();
    scene = await import(/* @vite-ignore */ stage.dataset.module!).catch(staticScene);
    afterPaint(async () => {
      const layout = choice;
      line = await scene.mountLayout(overview, { layout, onPellet: open });
      if (layout !== choice) line.setLayout(choice);
      stage.querySelector('.scene-loading')?.remove();
      trigger.disabled = false;
    });
  },
  // Reduced motion shortens the pinned hero. Keep the next scene off the first screen.
  { rootMargin: reduced.matches ? '20% 0px' : '55% 0px' },
);
lazy.observe(stage);
