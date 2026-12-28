// Far-field diffraction from one uniformly lit slit. Angles are in degrees,
// widths and the wavelength share any one unit.
const radians = Math.PI / 180;

/** Total phase difference between the wavelets from the two slit edges. */
export const edgePhase = (angle, width, wavelength) =>
  2 * Math.PI * width / wavelength * Math.sin(angle * radians);

/** Signed resultant relative to the center, the ratio of chord to arc. */
export const fieldRatio = beta =>
  Math.abs(beta) < 1e-8 ? 1 : Math.sin(beta / 2) / (beta / 2);

export const intensityRatio = beta => fieldRatio(beta) ** 2;

/** Observation angle that produces a given edge-to-edge phase difference. */
export const angleForPhase = (beta, width, wavelength) =>
  Math.asin(beta * wavelength / (2 * Math.PI * width)) / radians;

/**
 * Point a fraction v of the way along a phasor chain of fixed length whose
 * direction turns through beta. The chain is symmetric about x = 0 with its
 * midpoint at y = 0, and y increases toward the center of curvature.
 */
export function chainPoint(v, beta, length) {
  if (Math.abs(beta) < 1e-5) return [length * (v - .5), 0];
  const radius = length / beta, turn = beta * (v - .5);
  return [radius * Math.sin(turn), radius * (1 - Math.cos(turn))];
}
