// Isolate mixed-direction runs without changing the underlying string.
// Decimal ranges and the country code must stay together on a narrow screen.
const mixed = /((?:\+?[0-9A-Za-zØ≥≤][A-Za-z0-9µ@\/+.,:_%×²³–°-]*(?: [A-Za-z0-9+Ø≥≤][A-Za-z0-9µ@\/+.,:_%×²³–°-]*)*))/g;
const ranges = /(\d+(?:[.,]\d+)?[–-]\d+(?:[.,]\d+)?)/g;
export function textRuns(value: string, rtl: boolean) {
  const parts = value.split(rtl ? mixed : ranges);
  for (let i = 1; i < parts.length; i += 2) {
    const suffix = parts[i].match(/[.,:]+$/)?.[0];
    if (!suffix) continue;
    parts[i] = parts[i].slice(0, -suffix.length);
    parts[i + 1] = suffix + parts[i + 1];
  }
  return parts.map((text, index) => ({
    text,
    isolate: index % 2 === 1,
    keep: index % 2 === 1 && text.length <= 20 && /(?:^\+\d|\d[–-]\d|@)/.test(text),
  }));
}
export function showFeedback(target: HTMLElement, value: string) {
  const runs = textRuns(value, document.documentElement.dir === 'rtl');
  target.replaceChildren(...runs.map(({ text, isolate, keep }) => {
    if (!isolate) return document.createTextNode(text);
    const token = document.createElement('bdi');
    token.dir = 'ltr';
    token.classList.toggle('fixed-run', keep);
    token.textContent = text;
    return token;
  }));
}
