const drawer = document.querySelector<HTMLElement>('#mobileDrawer')!;
const search = document.querySelector<HTMLElement>('#searchOverlay')!;
const menu = document.querySelector<HTMLButtonElement>('[data-open-drawer]')!;
const quote = document.querySelector<HTMLElement>('#quoteModal')!;
const rail = document.querySelector<HTMLElement>('.rail')!;
const contact = document.querySelector<HTMLElement>('#machine-finder')!;
let origin: HTMLElement | null = null;
// Capture the trigger before a pointer click hides it or makes the page inert.
document.addEventListener(
  'click',
  (event) => {
    const trigger = (event.target as Element).closest<HTMLElement>(
      '[data-open-quote],[data-open-drawer],[data-open-search]',
    );
    if (trigger && search.contains(trigger)) search.hidden = true;
    if (trigger && !origin) origin = trigger.closest("dialog") ? document.querySelector<HTMLElement>(`[data-line][href="#${trigger.closest("dialog")!.id}"]`) : trigger;
  },
  true,
);
const modalObserver = new MutationObserver(() => {
  const current = !quote.hidden ? quote : !drawer.hidden ? drawer : !search.hidden ? search : null;
  menu.setAttribute('aria-expanded', String(!drawer.hidden));
  for (const el of document.querySelectorAll<HTMLElement>(
    'body > :is(header,main,footer,.search-overlay,.drawer-backdrop,.quote-backdrop)',
  )) {
    el.inert = !!current && current !== el;
  }
  if (!current) {
    // The drawer closes before its quote action bubbles to the dialog.
    // Preserve the menu trigger across that handoff.
    requestAnimationFrame(() => {
      if (!quote.hidden || !drawer.hidden || !search.hidden) return;
      origin?.focus({ preventScroll: true });
      origin = null;
    });
  } else if (current === drawer)
    drawer.querySelector<HTMLButtonElement>('[data-close-drawer]')?.focus();
  else if (current === search) search.querySelector('input')?.focus();
  else quote.querySelector<HTMLInputElement>('input[name=name]')?.focus({ preventScroll: true });
});
for (const layer of [drawer, quote, search])
  modalObserver.observe(layer, { attributes: true, attributeFilter: ['hidden'] });

const obstacles = document.querySelectorAll<HTMLElement>(
  'main :is(a,button:not(.rail),h2,h3,p,summary,figure,figcaption,.media,.jumpbar,.stage-head,dt,dd,select,video,.item,.plans,.splitter)',
);
const small = matchMedia('(max-width: 900px)');
const mobile = matchMedia('(width < 768px)');
function positionRail() {
  if (mobile.matches) return;
  const bottom = contact.getBoundingClientRect().top;
  let hide = bottom <= innerHeight + 8;
  if (small.matches && !hide) {
    const box = rail.getBoundingClientRect();
    // Keep the thumb action clear of controls and copy as the page moves.
    const x = box.left - 6,
      y = box.top - 6;
    hide = Array.from(obstacles).some((el) => {
      if (el.closest('.rail,[inert],dialog:not([open])') || !el.getClientRects().length) return false;
      const rect = el.getBoundingClientRect();
      return rect.right > x && rect.bottom > y && rect.top < box.bottom + 6;
    });
  }
  rail.classList.toggle('away', hide);
}
let pending = false;
function schedule() {
  if (!pending)
    requestAnimationFrame(() => {
      pending = false;
      positionRail();
    });
  pending = true;
}
window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule);
new ResizeObserver(schedule).observe(document.body);
document.addEventListener('click', schedule);
positionRail();
export {};
