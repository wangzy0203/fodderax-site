export function clampDesc(text: string, max = 154): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const slice = clean.slice(0, max - 1);
  const lastDot = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('; '));
  if (lastDot >= Math.floor(max * 0.65)) {
    return slice.slice(0, lastDot + 1).trim();
  }
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace > Math.floor(max * 0.5) ? slice.slice(0, lastSpace) : slice;
  return cut.replace(/[,:;—–\-\s]+$/, '') + '.';
}
