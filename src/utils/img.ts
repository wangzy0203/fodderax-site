import dims from '../data/imageDims.json';

import millDims from "../data/millDims.json";

const map: Record<string, number[]> = { ...dims, ...millDims };

export function imgSize(src?: string): { width?: number; height?: number } {
  if (!src) return {};
  const clean = src.replace(/^https?:\/\/[^/]+/, '').split('?')[0];
  const pair = map[clean];
  return pair?.length === 2 ? { width: pair[0], height: pair[1] } : {};
}
