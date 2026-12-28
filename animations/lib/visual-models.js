// Coordinates are in the units used on each chapter's axes.
export const shift = degrees => 0.37 * Math.sin(degrees * Math.PI / 180) ** 2;
export const endpoints = ct => [2.7 - 0.6 * ct, 6.7 - 0.6 * ct];
export const energy = p => Math.hypot(1, p) - 1;
export const speed = p => p / Math.hypot(1, p);

export function bounce(prime, a, time) {
  const moving = a !== prime;
  const vx = moving ? (a ? 0.6 : -0.6) : 0;
  const vertical = (a ? 1 : -1) * (moving ? 0.4 : 0.5);
  return { x: vx * time, y: vertical * Math.abs(time), vx, vy: vertical * Math.sign(time) };
}

// Repeat the same experiment when a reader scrubs backwards or resets.
let seed = 431;
export const phases = Array.from({ length: 64 }, () => {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return 2 * Math.PI * seed / 2 ** 32;
});

export function exposure(count, fixed) {
  const angles = fixed ? [0] : phases.slice(0, count);
  const mean = fn => angles.reduce((sum, angle) => sum + fn(angle), 0) / angles.length;
  const x = mean(Math.cos);
  const y = mean(Math.sin);
  return {
    contrast: Math.hypot(x, y),
    current: delta => (1 + Math.cos(delta + angles.at(-1))) / 2,
    average: delta => (1 + x * Math.cos(delta) - y * Math.sin(delta)) / 2
  };
}
