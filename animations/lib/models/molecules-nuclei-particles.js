// Axial cuts through normalized combinations of hydrogen 1s orbitals.
// Distances in Bohr radii, densities relative to an isolated 1s peak.
export function molecular(x, d, sign) {
  const overlap = Math.exp(-d) * (1 + d + (d * d) / 3);
  const a = Math.exp(-Math.abs(x + d / 2)),
    b = Math.exp(-Math.abs(x - d / 2));
  return (a + sign * b) ** 2 / (2 * (1 + sign * overlap));
}

export function ionize(oxygen, removed) {
  const bonding = 8 - (oxygen ? 0 : removed);
  const anti = (oxygen ? 4 : 2) - (oxygen ? removed : 0);
  return { bonding, anti, order: (bonding - anti) / 2 };
}

// Time in periods of H₂. Use mass numbers and a common force constant.
export function stretch(t, m) {
  const ratio = Math.sqrt((1 + m) / (2 * m));
  const separation = 130 + 33 * Math.cos(2 * Math.PI * t * ratio);
  return { ratio, left: (-separation * m) / (1 + m), right: separation / (1 + m) };
}

export const radius = (A) => 1.2 * Math.cbrt(A);

// Reproducible inverse-CDF sampling keeps the same nuclei when scrubbing.
export function lifetimes(seed) {
  return Array.from({ length: 100 }, () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return -Math.log2((seed + 0.5) / 2 ** 32);
  });
}

export const alphaEnergy = (4.27 * 234) / 238;

export function missing(x, y) {
  return { x: -x, y: -y, magnitude: Math.hypot(x, y) };
}

// Mean lengths in km. cτ₀ = 0.660 km.
export function muon(K) {
  const gamma = 1 + K / 105.7;
  const beta = Math.sqrt(1 - 1 / gamma ** 2);
  return { gamma, lab: 0.66 * beta * gamma, undilated: 0.66 * beta };
}

// Negative signs denote antiquarks. Keep charge and baryon number in thirds.
export const hadrons = [
  ['π⁺', 'u', '-d'],
  ['K⁺', 'u', '-s'],
  ['K⁰', 'd', '-s'],
  ['p', 'u', 'u', 'd'],
  ['n', 'u', 'd', 'd'],
  ['Λ⁰', 'u', 'd', 's'],
  ['Antiproton', '-u', '-u', '-d'],
];
export function numbers(q) {
  const sign = q.startsWith('-') ? -1 : 1;
  return [sign * (q.endsWith('u') ? 2 : -1), sign, q.endsWith('s') ? -sign : 0];
}
export function totals(quarks) {
  return quarks.reduce((sum, q) => numbers(q).map((n, i) => sum[i] + n), [0, 0, 0]);
}

export const survivors = (initial, halfLives) => initial * 2 ** -halfLives;
export const recoilDisplacement = distance => -distance * 4 / 234;

// Rigid rotor with equal rotational constants in both vibrational states.
// Offsets are measured in units of the rotational constant B.
export const rotationalEnergy = j => j * (j + 1);
export const branches = Array.from({ length: 5 }, (_, j) => [
  ['P', j + 1, -2 * (j + 1)], ['R', j, 2 * (j + 1)]
]).flat();
export const populationWeight = j => (2 * j + 1) * Math.exp(-0.18 * j * (j + 1));

// Incoming and outgoing particles at the two scattering and two decay vertices.
const charges = { 'e⁻': -1, 'γ': 0, n: 0, p: 1, 'W⁻': -1, 'ν̄ₑ': 0 };
export const vertices = [
  [['e⁻'], ['e⁻', 'γ']],
  [['e⁻', 'γ'], ['e⁻']],
  [['n'], ['p', 'W⁻']],
  [['W⁻'], ['e⁻', 'ν̄ₑ']]
];
export const charge = particles => particles.reduce((sum, particle) => sum + charges[particle], 0);
export function chargeTerms(particles) {
  return particles.map((particle, i) => {
    const q = charges[particle];
    if (i) return q < 0 ? ' − ' + Math.abs(q) : ' + ' + q;
    return q < 0 ? '−' + Math.abs(q) : q > 0 ? '+' + q : '0';
  }).join('');
}
