const drawer = document.querySelector<HTMLElement>('#mobileDrawer')!;
const search = document.querySelector<HTMLElement>('#searchOverlay')!;
const menu = document.querySelector<HTMLButtonElement>('[data-open-drawer]')!;
const quote = document.querySelector<HTMLElement>('#quoteModal')!;
const rail = document.querySelector<HTMLElement>('.rail')!;
const contact = document.querySelector<HTMLElement>('#machine-finder')!;
const notice = document.querySelector<HTMLElement>('#inquiry-status')!.dataset;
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

for (const form of document.querySelectorAll<HTMLFormElement>('[data-inquiry-form]')) {
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const msg = form.querySelector<HTMLElement>('[data-form-msg]')!;
  const isQuote = quote.contains(form);
  const invalid = () => {
    msg.textContent = isQuote ? notice.quoteInvalid! : notice.invalid!;
    msg.classList.add('err');
  };
  form.addEventListener('invalid', invalid, true);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    const data = new FormData(form);
    if (!['name', isQuote ? 'email' : 'contact'].every(key => String(data.get(key) ?? '').trim())) {
      invalid();
      return;
    }

    submit.disabled = true;
    msg.textContent = '';
    msg.classList.remove('err');
    let sent = false;
    try {
      const res = await fetch(form.action, { method: 'POST', body: data });
      sent = res.ok;
    } catch {
      // Network failures use the same contact fallback as non-2xx responses.
    }
    if (!sent) {
      submit.disabled = false;
      msg.textContent = notice.message!;
      msg.classList.add('err');
      return;
    }

    let redirected = false;
    const goThankYou = () => {
      if (redirected) return;
      redirected = true;
      window.location.href = '/thank-you/';
    };
    try {
      const { fxTrack } = window as Window & {
        fxTrack?: (name: string, params: Record<string, string>, callback: () => void) => void;
      };
      if (typeof fxTrack === 'function') {
        window.setTimeout(goThankYou, 800);
        fxTrack('form_submit', {
          form_source: String(data.get('source') || 'website'),
          product: String(data.get('product') || 'general').trim() || 'general',
          tracked_by: 'fodderax',
        }, goThankYou);
        return;
      }
    } catch {
      // Tracking must never prevent confirmation of a successful inquiry.
    }
    goThankYou();
  });
}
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

const selected = document.querySelector<HTMLSelectElement>('.contact select')!;
const modalSelect = quote.querySelector<HTMLSelectElement>('select')!;
modalSelect.addEventListener('change',sync);
function sync() {
 const option = Array.from(selected.options).find(o=>o.value===modalSelect.value);
 if(option)selected.value=option.value;
}
document.addEventListener('click',event=>{
 const trigger=(event.target as Element).closest<HTMLElement>('[data-open-quote]');
 if(trigger?.dataset.product)queueMicrotask(sync);
});
