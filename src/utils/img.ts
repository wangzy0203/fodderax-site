import dims from '../data/imageDims.json';

const map = dims as Record<string, [number, number]>;

export function imgSize(src?: string): { width?: number; height?: number } {
  if (!src) return {};
  const clean = src.replace(/^https?:\/\/[^/]+/, '').split('?')[0];
  const pair = map[clean];
  return pair ? { width: pair[0], height: pair[1] } : {};
}
