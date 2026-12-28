// Times for the hypothetical ether experiment are measured in L/c.
export function race(t, beta = 0.6) {
  const along = 2 / (1 - beta ** 2);
  const across = Math.sqrt(2 * along);
  return {
    along,
    across,
    origin: beta * t,
    x: Math.max(0, Math.min(t * (1 - beta), (along - t) * (1 + beta))),
    y: Math.max(0, (Math.min(t, across - t) * 2) / across)
  };
}

export const gamma = (beta) => 1 / Math.sqrt(1 - beta * beta);

export function events(beta) {
  const x = gamma(beta) * (600 - 300 * beta);
  const ct = gamma(beta) * (300 - 600 * beta);
  return { x, ct, interval: ct * ct - x * x };
}

// An incoherent, uniform line source spans a phase range 2πw at the slits.
export function visibility(w) {
  return w === 0 ? 1 : Math.sin(Math.PI * w) / (Math.PI * w);
}

// Film thickness and wavelength must be in the same units. The contrast
// is normalized separately for the reflected and transmitted patterns.
export function film(t, wavelength, transmitted) {
  const reflected = Math.sin((2 * Math.PI * t) / wavelength) ** 2;
  return transmitted ? 1 - reflected : reflected;
}

// Midpoint quadrature over u = y/a. The observation coordinate is
// q = ax/(λL). Omit the common propagation phase and amplitude.
export function slitProfile(F, samples = 320) {
  const n = 192;
  const imag = new Float64Array(samples + 1);
  const profile = new Float64Array(samples + 1);
  for (let j = 0; j < n; j++) {
    const u = (j + 0.5) / n - 0.5;
    const step = (-2 * Math.PI * u * 8) / samples;
    const phase = Math.PI * (F * u * u + 8 * u);
    const c = Math.cos(step),
      s = Math.sin(step);
    let x = Math.cos(phase),
      y = Math.sin(phase);
    for (let i = 0; i <= samples; i++) {
      profile[i] += x;
      imag[i] += y;
      const next = c * x - s * y;
      y = s * x + c * y;
      x = next;
    }
  }
  // The imaginary component is also needed away from the far-field limit.
  return profile.map((re, i) => (re * re + imag[i] ** 2) / (n * n));
}

// First order resolving power and the local grating peak approximation.
export const resolvingLines = (mean, separation) => Math.ceil(mean / separation);
export function gratingPeak(x, wavelength, lines) {
  const z = Math.PI * (x - wavelength) / (wavelength / lines);
  return Math.abs(z) < 1e-8 ? 1 : (Math.sin(z) / z) ** 2;
}

// In units c = 1, pulses start together at the center of the train.
export function trainArrivals(beta, ground, restHalf = 1.7) {
  const half = ground ? restHalf / gamma(beta) : restHalf;
  const speed = ground ? beta : 0;
  return { half, hitBack: half / (1 + speed), hitFront: half / (1 - speed) };
}
