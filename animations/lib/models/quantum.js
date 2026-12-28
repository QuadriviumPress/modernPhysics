// Ideal equal-path neutron interferometer, horizontal length 5 cm.
// h is in mm, speed in m/s. Report the magnitude of the phase lag.
export function neutron(h, speed) {
  const phase = (1.675e-27 * 9.81 * 0.05 * h * 0.001) / (1.055e-34 * speed);
  return { phase, plus: Math.cos(phase / 2) ** 2 };
}

// Equal prior probabilities for the two marker outcomes.
export function marked(x, phase, erase) {
  const mean = Math.exp(-4 * x * x);
  const modulation = erase ? Math.cos(6 * Math.PI * x + phase) : 0;
  return [(mean * (1 + modulation)) / 2, (mean * (1 - modulation)) / 2];
}

// Minimum-uncertainty Gaussian. nm, fs and electron masses.
export function spread(t, width, mass) {
  return Math.hypot(width, (0.11577 * t) / (2 * mass * width));
}

export function stationary(x, phase, n) {
  const amplitude = Math.sin(n * Math.PI * x);
  return { re: amplitude * Math.cos(phase), im: -amplitude * Math.sin(phase), density: amplitude ** 2 };
}

export const current = (change) => Math.exp(-2 * 10.25 * change);

// Normalized Hermite functions in oscillator length units.
export function oscillator(n, x) {
  let prev = 0,
    psi = Math.PI ** -0.25 * Math.exp((-x * x) / 2);
  for (let k = 1; k <= n; k++) {
    const next = Math.sqrt(2 / k) * x * psi - Math.sqrt((k - 1) / k) * prev;
    prev = psi;
    psi = next;
  }
  return psi ** 2;
}

// Probability in bins of width 0.2 classical amplitudes.
export function bins(n) {
  const A = Math.sqrt(2 * n + 1);
  const cdf = (x) => Math.asin(Math.max(-1, Math.min(1, x))) / Math.PI;
  return Array.from({ length: 16 }, (_, i) => {
    const left = (i - 8) / 5;
    let quantum = 0;
    for (let j = 0; j < 64; j++) quantum += (oscillator(n, A * (left + (j + 0.5) / 320)) * A) / 320;
    return { quantum, classical: cdf((i - 7) / 5) - cdf(left) };
  });
}

export const box = (z, y) =>
  [
    [2, 1, 1],
    [1, 2, 1],
    [1, 1, 2],
  ].map(([i, j, k]) => 376 * ((i / 5) ** 2 + (j / y) ** 2 + (k / z) ** 2));

// Coulomb effective potential in Hartrees, radius in Bohr radii.
export const potential = (r, l) => -1 / r + (l * (l + 1)) / (2 * r * r);
export const radial = (r) => 4 * r * r * Math.exp(-2 * r);
export const enclosed = (r) => 1 - (1 + 2 * r + 2 * r * r) * Math.exp(-2 * r);

// Spin is unchanged. All examples are downward in energy.
export const transitions = [
  ['2p', 0, '1s', 0],
  ['2s', 0, '1s', 0],
  ['3d', 2, '2p', 1],
  ['3d', 2, '2p', 0],
  ['3d', 0, '1s', 0],
  ['4p', -1, '1s', 0],
];
export function dipole([from, m, to, k]) {
  const l = (s) => 'spd'.indexOf(s[1]);
  const dl = l(to) - l(from),
    dm = k - m;
  return { dl, dm, allowed: Math.abs(dl) === 1 && Math.abs(dm) <= 1 };
}

// Idealized snapshots after pump relaxation, with equal degeneracies.
export const inversion = (upper, four) => upper - (four ? 0 : 100 - upper);
