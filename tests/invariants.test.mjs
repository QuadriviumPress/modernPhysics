import test from 'node:test';
import assert from 'node:assert/strict';
import { transform, normalizedIntensity, pair } from '../animations/lib/models/frames-and-photons.js';
import { levelEnergy, emissionNM, wellProbability, stepFlux } from '../animations/lib/models/atomic.js';
import { survivors, recoilDisplacement } from '../animations/lib/models/molecules-nuclei-particles.js';
import { resolvingLines, gratingPeak } from '../animations/lib/models/optics-relativity.js';

function close(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-10, actual + ' versus ' + expected);
}

test('Lorentz transformations preserve timelike, null and spacelike intervals', () => {
  for (const beta of [-0.99, -0.6, 0, 0.8, 0.99]) {
    for (const x of [-3, 0, 2, 4]) {
      const [X, T] = transform(x, 2, beta, true);
      close(T*T - X*X, 4 - x*x);
    }
  }
});

test('two-source fringes repeat every wavelength and grating peaks resolve at the first zero', () => {
  for (let i = -5; i <= 5; i++) {
    close(normalizedIntensity(i), 1);
    close(normalizedIntensity(i + 0.5), 0);
  }
  const lines = resolvingLines(589.3, 0.6);
  assert.equal(lines, 983);
  close(gratingPeak(589, 589, lines), 1);
  close(gratingPeak(589 + 589 / lines, 589, lines), 0);
});

test('well probabilities normalize and step flux is conserved', () => {
  for (let n = 1; n <= 10; n++) {
    close(wellProbability(n, 1) - wellProbability(n, 0), 1);
    const { R, T } = stepFlux(n / 10);
    close(R + T, 1);
  }
});

test('hydrogen levels follow inverse squares and Balmer alpha is red', () => {
  for (let n = 1; n <= 5; n++) close(levelEnergy(n) * n*n, -13.6);
  assert.equal(Math.round(emissionNM(3, 2)), 656);
  close(emissionNM(Infinity, 2), 1240 / 3.4);
});

test('mean population halves and the alpha decay center of mass stays fixed', () => {
  for (let t = 0; t <= 5; t += 0.25) {
    close(survivors(100, t + 1), survivors(100, t) / 2);
    close(234 * recoilDisplacement(t) + 4*t, 0);
  }
});

test('photon conversion conserves energy and longitudinal momentum with recoil', () => {
  for (const energy of [1.03, 1.5, 2, 4]) {
    const { p, q, recoil } = pair(energy, true);
    close(p + q, energy);
    close(Math.hypot(p, 1.022) + recoil, energy);
  }
});
