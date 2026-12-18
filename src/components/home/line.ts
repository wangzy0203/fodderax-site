export const layouts = ['tower', 'flat'] as const;
export type Layout = (typeof layouts)[number];
export const labels = { tower: 'Steel-Tower', flat: 'Flat-Floor' };
