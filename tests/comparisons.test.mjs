import assert from 'node:assert/strict';
import test from 'node:test';
import {
  drift,
  transform,
  twins,
  velocity,
  available,
  intensity,
  normalizedIntensity,
  coating,
  envelope,
  wavelengthPM,
  pair,
} from '../animations/lib/models/frames-and-photons.js';

const close = (a, b, tol = 1e-10) => assert.ok(Math.abs(a - b) < tol, a + ' differs from ' + b);

test('seasonal drift reverses and disappears with equal arms', () => {
  close(drift(0, 1), 0.4, 1e-6);
  close(drift(0.5, 1), -0.4, 1e-6);
  close(drift(0.25, 1), 0);
  close(drift(0, 0), 0);
});

test('both light rays remain null under boosts and velocity addition preserves c', () => {
  for (const s of [-1, 1]) {
    const [x, t] = transform(s, 1, 0.6, true);
    close(x / t, s);
    close(transform(s, 1, 0.6, false)[0], s - 0.6);
    close(velocity(0.9, s), s);
  }
  close(velocity(0.6, 0.6), 1.2 / 1.36);
});

test('changing simultaneity leaves the ship clock continuous', () => {
  close(twins(5 - 1e-12).assigned, 1.8);
  close(twins(5).assigned, 8.2);
  close(twins(5).proper, 3);
  close(twins(10).proper, 6);
  close(twins(10).assigned, 10);
});

test('the same extra two rest masses require different kinetic energy budgets', () => {
  close(available(6, true), 2);
  close(available(2, false), 2);
});

test('fringe shifts preserve the integrated intensity', () => {
  for (const phase of [0, 0.7, Math.PI]) {
    let sum = 0;
    for (let i = 0; i < 342; i++) sum += intensity((3 * (i + 0.5)) / 342, phase);
    close(sum / 342, 2);
  }
});

test('thin-film limits and missing orders match the chapter examples', () => {
  const ideal = Math.sqrt(1.52);
  close(coating(ideal, 550 / (4 * ideal), 550).R, 0);
  close(coating(1.38, 0, 550).R, (0.52 / 2.52) ** 2);
  close(coating(1.38, 99.6, 550).R, 0.0126, 0.0001);
  for (const d of [5, 10]) {
    close(envelope(5, 2, d), 0);
    close(envelope(0, 2, d), 1);
    assert.ok(envelope(2, 2, d) > 0);
  }
});

test('X-ray cutoff scales inversely with voltage', () => {
  close(wavelengthPM(80), 15.498025);
  close(wavelengthPM(40), 2 * wavelengthPM(80));
});

test('a massive recoil partner balances both energy and momentum', () => {
  for (let i = 103; i <= 400; i++) {
    const E = i / 100;
    assert.ok(pair(E, false).p < E);
    const { p, q, recoil } = pair(E, true);
    close(p + q, E);
    close(Math.hypot(p, 1.022) + recoil, E);
    close(recoil * (2e5 + recoil), q * q);
  }
});

test('the path difference graph tracks normalized intensity across three periods', () => {
  for (let n = 0; n < 3; n++) {
    close(normalizedIntensity(n), 1);
    close(normalizedIntensity(n + 0.25), 0.5);
    close(normalizedIntensity(n + 0.5), 0);
    close(normalizedIntensity(n + 0.75), 0.5);
  }
});
