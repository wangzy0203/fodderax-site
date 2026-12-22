import dims from '../data/imageDims.json';

import millDims from "../data/millDims.json";

const map: Record<string, number[]> = { ...dims, ...millDims };

export function imgSize(src?: string): { width?: number; height?: number } {
  if (!src) return {};
  const clean = src.replace(/^https?:\/\/[^/]+/, '').split('?')[0];
  const pair = map[clean];
  return pair?.length === 2 ? { width: pair[0], height: pair[1] } : {};
}

/** Offer an uncropped card derivative on small screens. Keep the full image as fallback. */
export function cardSource(src: string) {
  const path = '/images/cards/' + src.split('/').pop();
  if (!map[path]) return undefined;
  return {
    media: '(max-width: 640px)',
    srcset: import.meta.env.BASE_URL.replace(/\/$/, '') + path,
    ...imgSize(path),
  };
}
