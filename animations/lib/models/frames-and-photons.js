import { gamma } from './optics-relativity.js';

// Illustrative preferred-frame speeds: 300 and 30 km/s, with c ≈ 300000 km/s.
// Return the change from quadrature for a 1 m arm difference at 500 nm.
export function drift(year, difference) {
  const squared = 1.01e-6 + 2e-7 * Math.cos(2 * Math.PI * year);
  return 4e6 * difference * (gamma(Math.sqrt(squared)) - gamma(Math.sqrt(1.01e-6)));
}

export function transform(x, t, b, lorentz) {
  return lorentz ? [gamma(b) * (x - b * t), gamma(b) * (t - b * x)] : [x - b * t, t];
}

export function twins(t) {
  const x = 0.8 * Math.min(t, 10 - t);
  return { x, proper: t / gamma(0.8), assigned: t - (t < 5 ? 0.8 : -0.8) * x };
}

export const velocity = (v, u) => (v + u) / (1 + v * u);

// Equal projectile and target masses. K is the total lab kinetic energy in mc².
export function available(K, fixed) {
  return fixed ? Math.sqrt(4 + 2 * K) - 2 : K;
}

export const intensity = (x, phase) => 2 + 2 * Math.cos(2 * Math.PI * x + phase);
// Equal coherent sources have a peak intensity of four single-source units.
export const normalizedIntensity = pathInWavelengths => intensity(pathInWavelengths, 0) / 4;

// Normal incidence, lossless film. Sum all internal reflections to obtain
// the net field returning from below the air-film interface.
export function coating(n, thickness, wavelength) {
  const a = (1 - n) / (1 + n),
    b = (n - 1.52) / (n + 1.52);
  const phase = (4 * Math.PI * n * thickness) / wavelength;
  const c = Math.cos(phase),
    s = Math.sin(phase);
  const factor = ((1 - a * a) * b) / (1 + 2 * a * b * c + (a * b) ** 2);
  const re = factor * (c + a * b),
    im = factor * s;
  return { a, re, im, R: (a + re) ** 2 + im ** 2 };
}

export function envelope(order, width, separation) {
  const x = (Math.PI * order * width) / separation;
  return x === 0 ? 1 : (Math.sin(x) / x) ** 2;
}

export const wavelengthPM = (keV) => 1239.842 / keV;

// Symmetric collinear leptons maximize the pair momentum at fixed energy.
// With a stationary 100 GeV/c² nucleus, iterate the small recoil correction.
// Inputs are above threshold (1.03–4 MeV). Use c = 1 throughout.
export function pair(E, nucleus) {
  const M = 1e5;
  let recoil = 0;
  for (let i = 0; ; i++) {
    const p = Math.sqrt((E - recoil) ** 2 - 1.022 ** 2);
    const q = E - p;
    if (!nucleus || i === 6) return { p, q, recoil };
    recoil = (q * q) / (Math.hypot(M, q) + M);
  }
}
