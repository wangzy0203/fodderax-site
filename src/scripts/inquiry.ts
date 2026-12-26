// Keep the native POST action intact. Enhanced submissions require a positive JSON acknowledgement.
export async function submitInquiry(form: HTMLFormElement, data: FormData) {
  if (form.getAttribute('aria-busy') === 'true') return true;
  const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const error = form.querySelector<HTMLElement>('[data-form-msg]')!;
  error.textContent = '';
  button.disabled = true;
  form.setAttribute('aria-busy', 'true');
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 18000);
  try {
    const response = await fetch(form.action, {
      method: 'POST', body: data, headers: { Accept: 'application/json' },
      redirect: 'error', signal: controller.signal
    });
    if (!response.ok || (await response.json())?.ok !== true) throw new Error('Inquiry rejected');
  } catch {
    button.disabled = false;
    form.removeAttribute('aria-busy');
    return false;
  } finally {
    clearTimeout(timeout);
  }
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    location.assign(form.dataset.thanks || '/thank-you/');
  };
  const track = (window as Window & {
    fxTrack?: (type: string, params: Record<string, string>, cb: () => void) => void
  }).fxTrack;
  if (data.get('website_url') || typeof track !== 'function') {
    go();
    return true;
  }
  // Attribution never includes free-form fields, and tracking cannot delay confirmation indefinitely.
  window.setTimeout(go, 800);
  try {
    track('form_submit', {
      language: document.documentElement.lang, tracked_by: 'fodderax',
      form_source: String(data.get('source') || 'website'),
      page_key: String(data.get('page_key') || ''), slug: String(data.get('slug') || '')
    },go);
  } catch {
    go();
  }
  return true;
}
window.addEventListener('pageshow', e => {
  if (!e.persisted) return;
  for (const form of document.querySelectorAll<HTMLFormElement>('form[aria-busy="true"]')) {
    form.removeAttribute('aria-busy');
    form.querySelector<HTMLButtonElement>('button[type=submit]')!.disabled = false;
  }
});
