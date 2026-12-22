// Use identical boundaries for rendered text, native controls and dynamic form messages.
export const token =
  /(?:20GP|40HQ|40OT):\s*\d+(?:[–-]\d+)?|\+86(?:[ \u00a0-]?\d){11}|https?:\/\/[a-z0-9_./?&@#=%:+~-]+|[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:[Øø±≥≤≈~<>+−–-]\s*)?(?:[a-z0-9]+(?:[.,/‐‑–—×~+%-][a-z0-9]+)*[³²°%×]?)(?:\s*(?:[×xX/÷–~±+-]\s*[\dA-Za-z]+(?:[.,-]\d+)*[³²°%×]?|\s+(?:kW|kWh|mm|cm|m³|m²|kg|t\/h|V|Hz|rpm|20GP|40HQ|ft|°C|hp|mm²|kg\/h)(?![a-z0-9])))*/gi;
export const plain = (text) => text.replace(/[\u2066\u2069]/g, '');
export const native = (text) => plain(text).replace(token, (s) => '\u2066' + s + '\u2069');
export function parts(text, callback) {
  let p = 0;
  for (const m of text.matchAll(token)) {
    if (m.index > p) callback(text.slice(p, m.index), false);
    callback(m[0], true);
    p = m.index + m[0].length;
  }
  if (p < text.length) callback(text.slice(p), false);
}
