import * as flow from './locale-text';
const root = document.documentElement,
  body = document.body,
  rtl = root.dir === 'rtl',
  $ = (s, p = document) => p.querySelector(s),
  all = (s, p = document) => [...p.querySelectorAll(s)];
const drawer = $('.drawer-backdrop'),
  modal = $('.quote-backdrop'),
  viewer = $('.viewer'),
  screen = $('.screen', viewer),
  progress = $('.scroll-progress-bar');

function setText(node, s) {
  node.replaceChildren();
  if (!rtl) {
    node.textContent = s;
    return;
  }
  flow.parts(flow.plain(s), (s, isolated) => {
    if (!isolated) node.append(s);
    else {
      const part = document.createElement('span');
      part.className = 'ltr-inline';
      part.dir = 'ltr';
      part.textContent = s;
      node.append(part);
    }
  });
}
function syncSelect(el) {
  setText(el.nextElementSibling, el.selectedOptions[0]?.textContent.trim() || '');
}
function choose(el, value) {
  if (!el || !value) return;
  let opt = [...el.options].find((o) => o.value === value);
  if (!opt) {
    el.querySelector('[data-custom]')?.remove();
    opt = new Option(rtl ? flow.native(value) : value, value);
    opt.dataset.custom = '';
    el.add(opt);
  }
  el.value = value;
  el.dispatchEvent(new Event('change', { bubbles: true }));
}
all('.choice select').forEach((el) => {
  syncSelect(el);
  el.addEventListener('change', () => syncSelect(el));
});
if (rtl)
  all('input[name="contact"]').forEach((field) => {
    const update = () => {
      field.dir = /^[+0-9a-z@._-]/i.test(field.value.trim()) ? 'ltr' : 'rtl';
    };
    field.addEventListener('input', update);
    update();
  });
function measure() {
  const full = root.scrollHeight - innerHeight;
  progress.style.transform = 'scaleX(' + Math.max(0, Math.min(1, full ? scrollY / full : 0)) + ')';
}
addEventListener('scroll', measure, { passive: true });
new ResizeObserver(measure).observe(body);
measure();
const menuOf = (toggle) =>
  toggle.classList.contains('lang-btn')
    ? $('.lang-menu')
    : document.getElementById(toggle.getAttribute('aria-controls'));
function toggleMenu(btn, on) {
  btn.setAttribute('aria-expanded', String(on));
  menuOf(btn).hidden = !on;
}
const menuButtons = all('.drop-toggle,.lang-btn');
function closeMenus(except) {
  menuButtons.forEach((b) => {
    if (b !== except) toggleMenu(b, false);
  });
}
function dismiss(dialog) {
  if (dialog.open) dialog.close();
}
function quoteOpen(button) {
  dismiss(drawer);
  closeMenus();
  const product = $('select[name=product]', modal);
  if (product) {
    if (button.dataset.product) choose(product, button.dataset.product);
    else {
      product.selectedIndex = 0;
      syncSelect(product);
    }
  }
  clearError($('form', modal));
  modal.showModal();
  modal.scrollTop = 0;
  $('input[name=name]', modal)?.focus({ preventScroll: true });
}
all('dialog').forEach((dialog) => {
  dialog.addEventListener('click', (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dismiss(dialog);
  });
  dialog.addEventListener('close', () => {
    if (dialog === drawer) {
      $('[data-open-drawer]').setAttribute('aria-expanded', 'false');
      closeMenus();
    }
    if (dialog === viewer) screen.replaceChildren();
  });
});
function show(node) {
  screen.replaceChildren(node);
  viewer.showModal();
}
document.addEventListener('click', (e) => {
  const x = e.target.closest('a,button');
  const toggle = x?.matches('.drop-toggle,.lang-btn') ? x : null;
  closeMenus(toggle);
  if (!x) return;
  if (toggle) {
    toggleMenu(toggle, menuOf(toggle).hidden);
    return;
  }
  if (x.hasAttribute('data-open-drawer')) {
    drawer.showModal();
    drawer.scrollTop = 0;
    x.setAttribute('aria-expanded', 'true');
    return;
  }
  if (x.hasAttribute('data-open-quote')) {
    quoteOpen(x);
    return;
  }
  if (x.hasAttribute('data-close-quote')) {
    dismiss(modal);
    return;
  }
  if (x.hasAttribute('data-close-drawer')) {
    dismiss(drawer);
    return;
  }
  if (x.hasAttribute('data-dismiss')) {
    dismiss(viewer);
    return;
  }
  if (x.hasAttribute('data-slide')) {
    const n = Number(x.dataset.slide);
    all('.plate').forEach((el, i) => (el.hidden = i !== n));
    all('[data-slide]').forEach((el, i) => el.setAttribute('aria-pressed', String(i === n)));
    return;
  }
  if (x.matches('.enlarge')) {
    show($('img', x).cloneNode(true));
    return;
  }
  if (drawer.contains(x) && x.matches('a')) dismiss(drawer);
});
document.addEventListener('keydown', (e) => {
  const open = menuButtons.find((btn) => !menuOf(btn).hidden);
  if (e.key === 'Escape' && open) {
    e.preventDefault();
    closeMenus();
    open.focus();
  }
  if (open && open.matches('.lang-btn') && ['ArrowDown', 'ArrowUp'].includes(e.key)) {
    e.preventDefault();
    const a = all('a', menuOf(open));
    a[
      (a.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : a.length - 1)) % a.length
    ].focus();
  }
});
document.addEventListener('focusin', (e) =>
  menuButtons.forEach((btn) => {
    if (drawer.contains(btn) && drawer.contains(e.target)) return;
    if (!menuOf(btn).hidden && btn !== e.target && !menuOf(btn).contains(e.target))
      toggleMenu(btn, false);
  }),
);

// A legacy handler on the landing tables scrolls to the former hero form.
// Handle only these buttons in capture so that focus follows the relocated form.
document.addEventListener(
  'click',
  (event) => {
    const x = event.target.closest('[data-pick-tier]');
    if (!x) return;
    const control = $('main select[name=capacity]');
    if (!control) return;
    event.stopPropagation();
    all('tbody tr').forEach((row) => row.classList.toggle('picked', row.contains(x)));
    choose(control, x.dataset.pickTier);
    $('#inquiry').scrollIntoView({ block: 'start' });
    control.focus({ preventScroll: true });
  },
  true,
);

function clearError(form) {
  $('[data-validation-note]', form)?.remove();
  $('[data-form-msg]', form).replaceChildren();
  all('[aria-invalid]', form).forEach((field) => field.removeAttribute('aria-invalid'));
}
function fail(form, invalid = []) {
  const box = $('[data-form-msg]', form);
  for (const field of invalid) field.setAttribute('aria-invalid', 'true');
  if (invalid.some((field) => ['name', 'contact'].includes(field.name))) {
    const note = document.createElement('div');
    note.className = 'full form-msg err';
    note.dataset.validationNote = '';
    setText(note, body.dataset.validation);
    box.before(note);
  }
  box.className = 'full form-msg err';
  box.setAttribute('role', 'alert');
  box.setAttribute('aria-live', 'assertive');
  setText(box, body.dataset.failure);
  box.scrollIntoView({ block: 'nearest' });
}
function receipt(data) {
  const go = () => location.assign(body.dataset.success);
  const params = {
    form_source: data.get('source'),
    product: data.get('product'),
    language: root.lang,
    tracked_by: 'fodderax',
  };
  if (typeof window.fxTrack !== 'function') {
    go();
    return;
  }
  try {
    window.fxTrack('form_submit', params, go);
  } catch {
    go();
  }
}
all('form').forEach((form) => {
  const send = $('button[type=submit]', form);
  form.noValidate = true;
  form.addEventListener('input', () => clearError(form));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (send.disabled) return;
    clearError(form);
    const invalid = all('[required]', form).filter(
      (field) => !field.value.trim() || !field.validity.valid,
    );
    if (invalid.length) {
      fail(form, invalid);
      return;
    }
    const data = new FormData(form);
    const selected = data.get('capacity'),
      def = $('[data-ru-default-prod],[data-ar-default-prod]', form);
    if (selected && def) data.set('product', def.value + ' — ' + selected);
    send.disabled = true;
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
        redirect: 'error',
        signal: AbortSignal.timeout(30000),
      });
      if (res.status !== 200 || (await res.json())?.ok !== true) throw new Error('Inquiry not accepted');
    } catch {
      send.disabled = false;
      fail(form);
      return;
    }
    receipt(data);
  });
});
window.addEventListener('pageshow', () => {
  all('form button[type=submit]').forEach((button) => (button.disabled = false));
  all('.choice select').forEach(syncSelect);
});
