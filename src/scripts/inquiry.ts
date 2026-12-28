import { showFeedback } from '../i18n/inline';

const forms = document.querySelectorAll<HTMLFormElement>('form[data-inquiry-form]');

function field(form: HTMLFormElement, name: string) {
  return form.elements.namedItem(name) as HTMLInputElement;
}

function ready(form: HTMLFormElement) {
  const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  form.removeAttribute('aria-busy');
  button.disabled = false;
  button.textContent = button.dataset.ready!;
}

function confirmed(form: HTMLFormElement, trap: boolean) {
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    location.assign(form.dataset.thanks!);
  };
  const track = (window as Window & {
    fxTrack?: (type: string, params: Record<string, string>, cb?: () => void) => void
  }).fxTrack;
  if (trap || typeof track !== 'function') return go();

  // Only build-time metadata. Never pass buyer input, a referrer, or query parameters.
  const meta = {
    language: document.documentElement.lang,
    tracked_by: 'fodderax',
    form_source: form.dataset.source!,
    page_path: form.dataset.path!,
    page_location: location.origin + form.dataset.path!,
    page_referrer: ''
  };
  window.setTimeout(go, 800);
  try {
    track('form_submit', meta);
    track('generate_lead', meta, go);
  } catch {
    go();
  }
}

for (const form of forms) {
  const loaded = field(form, 'form_loaded_at');
  const email = field(form, 'email');
  const phone = field(form, 'whatsapp');
  const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const error = form.querySelector<HTMLElement>('[data-form-msg]')!;
  const t = form.dataset;
  loaded.value = String(Date.now());
  field(form, 'page_url').value = location.origin + location.pathname;
  const warn = (notice: string) => {
    showFeedback(error, notice);
    error.scrollIntoView({ block: 'nearest' });
  };
  form.addEventListener('input', () => {
    email.removeAttribute('aria-invalid');
    phone.removeAttribute('aria-invalid');
    error.textContent = '';
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    const address = email.value.trim();
    const number = phone.value.trim();
    const user = address.split('@')[0];
    const invalidEmail = address && (!email.validity.valid || !/@[^@]+\.[^@.]+$/.test(address)
      || user.length > 64 || /^\.|\.$|\.\./.test(user));
    const invalidPhone = number && (!/^\+?[\p{Nd} ().\u00a0-]+$/u.test(number)
      || (number.match(/\p{Nd}/gu)?.length || 0) < 6);
    if ((!address && !number) || invalidEmail || invalidPhone) {
      const target = invalidPhone && !invalidEmail ? phone : email;
      target.setAttribute('aria-invalid', 'true');
      target.focus({ preventScroll: true });
      warn(t.validation!);
      return;
    }

    const data = new FormData(form);
    error.textContent = '';
    button.disabled = true;
    button.textContent = button.dataset.sending!;
    form.setAttribute('aria-busy', 'true');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 18000);
    let notice = t.unsent!;
    try {
      const response = await fetch(form.action, {
        method: 'POST', body: data, headers: { Accept: 'application/json' },
        redirect: 'error', signal: controller.signal
      });
      const result = await response.json();
      if (response.status === 200 && result?.ok === true) {
        confirmed(form, !!data.get('website_url'));
        return;
      }
      if (response.status === 429) notice = t.rate!;
      if (response.status === 422) {
        const fast = result?.error === 'fast_submit_retry' || result?.message === t.fast;
        notice = fast ? t.fast! : t.validation!;
        // A clock ahead of the server must not trap the buyer in repeated retries.
        if (fast && Number.isSafeInteger(result?.server_ms) &&
            (!/^[1-9][0-9]{12}$/.test(loaded.value) || Number(loaded.value) > result.server_ms))
          loaded.value = String(result.server_ms);
      }
    } catch {
      // Keep the exact input for retries, including on timeout or a non-JSON response.
    } finally {
      clearTimeout(timeout);
    }
    ready(form);
    warn(notice);
  });
}

window.addEventListener('pageshow', event => {
  if (event.persisted) forms.forEach(ready);
});

const tierForm = document.querySelector<HTMLFormElement>('#quote-top form[data-inquiry-form]');
if (tierForm) {
  const product = field(tierForm, 'inferred_product');
  const series = product.value;
  document.querySelectorAll<HTMLElement>('[data-pick-tier]').forEach(button => {
    button.addEventListener('click', () => {
      product.value = [series, button.dataset.pickTier].filter(Boolean).join(' · ');
      tierForm.scrollIntoView({ block: 'center', behavior: 'smooth' });
      field(tierForm, 'name').focus({ preventScroll: true });
    });
  });
}
