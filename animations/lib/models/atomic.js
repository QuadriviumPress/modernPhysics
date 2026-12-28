// Nonrelativistic electron wavelength in nm for a voltage in V.
export const wavelength = (V) => 1.226 / Math.sqrt(V);

// Position in units of the well width. Integrate 2 sin²(nπx).
export const wellProbability = (n, x) => x - Math.sin(2 * n * Math.PI * x) / (2 * n * Math.PI);

export function stepFlux(ratio) {
  const speed = Math.sqrt(1 - ratio);
  const density = 4 / (1 + speed) ** 2;
  const R = ((1 - speed) / (1 + speed)) ** 2;
  return { speed, density, R, T: speed * density };
}

export function multiplets(N) {
  return Array.from({ length: 1 + Math.floor(N / 2) }, (_, nr) => N - 2 * nr);
}

// One-electron ground state. x is in Bohr radii.
export const ionDensity = (Z, x) => 4 * Z ** 3 * x * x * Math.exp(-2 * Z * x);
export const ionEnergy = (Z) => 13.6 * Z * Z;

// Silver beam with a 0.50 m magnet. Return one-sided deflection in mm.
export function deflection(x, gradient, speed) {
  const L = Math.min(0.5, x);
  return ((1000 * 9.274e-24 * gradient) / (1.79e-25 * speed ** 2)) * L * (x - L / 2);
}

// Slater estimate for one valence electron of a neutral period-three atom.
export function screening(Z) {
  const same = (Z - 11) * 0.35;
  return { same, effective: Z - 2 - 8 * 0.85 - same };
}

// Bound levels in eV and photon wavelength in nm (chapter 10 precision).
export const levelEnergy = n => -ionEnergy(1) / n ** 2;
export const emissionNM = (initial, final) => 1240 / (levelEnergy(initial) - levelEnergy(final));

export const aboveGap = (photonEV, gapEV) => photonEV >= gapEV;
export const electronGain = (stages, yieldPerStage) => yieldPerStage ** stages;
