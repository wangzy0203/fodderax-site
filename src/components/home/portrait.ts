import widths from '../../data/portrait.json';

export function layer(name: keyof typeof widths) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '') + '/images/cutaway/';
  return {
    media: '(max-aspect-ratio: 7/10)',
    type: 'image/avif',
    // Chromium's speculative preloader and the picture must agree before layout.
    sizes: name === 'portrait' ? 'max(100vw, 56.28vh)' : 'max(49.31vw, 27.76vh)',
    srcset: widths[name].map(w => base + name + '-' + w + '.avif ' + w + 'w').join(', '),
  };
}
export const portrait = layer('portrait');
