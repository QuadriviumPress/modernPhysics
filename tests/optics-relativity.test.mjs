import assert from 'node:assert/strict';
import test from 'node:test';
import { events, film, gamma, race, slitProfile, visibility } from '../animations/lib/models/optics-relativity.js';

const close = (x, y, tolerance = 1e-10) => assert.ok(Math.abs(x - y) < tolerance, x + ' differs from ' + y);

test('both pulses travel at c in the hypothetical ether and return at separate times', () => {
  const { along, across } = race(0);
  close(across, 2.5);
  close(along, 3.125);
  const turn = race(across / 2);
  close(turn.y, 1);
  close(Math.hypot(turn.origin, turn.y), across / 2);
  const mirror = race(2.5);
  close(mirror.origin + mirror.x, 2.5);
  close(mirror.x, 1);
  close(mirror.y, 0);
  close(race(along).x, 0);
  close(race(along).origin, 2.5 - (along - 2.5));
});

test('changing frames reverses event order and leaves the interval invariant', () => {
  close(events(0.5).ct, 0);
  close(events(0.6).x, 525);
  close(events(0.6).ct, -75);
  for (let k = 0; k <= 80; k++) close(events(k / 100).interval, -270000, 1e-8);
});

test('coasting separation and relativistic energy use the same Lorentz factor', () => {
  close(gamma(0.6), 1.25);
  close(gamma(0.8), 5 / 3);
  for (let k = -80; k <= 80; k++) {
    const b = k / 100;
    close(gamma(b) ** 2 - (b * gamma(b)) ** 2, 1);
  }
});

test('film reflection zeros, complementary patterns and extended source contrast', () => {
  close(film(0, 550, false), 0);
  close(film(275, 550, false), 0);
  close(film(137.5, 550, false), 1);
  close(film(71, 550, false) + film(71, 550, true), 1);
  close(visibility(0), 1);
  close(visibility(1), 0);
  close(visibility(0.05), 0.995892735, 1e-8);
});

test('Fresnel profiles are symmetric and converge to the Fraunhofer slit pattern', () => {
  const near = slitProfile(8);
  const far = slitProfile(1 / 64);
  assert.ok(near[160] < near[80]);
  for (let i = 0; i <= 320; i++) {
    close(near[i], near[320 - i]);
    const x = Math.PI * (i / 40 - 4);
    close(far[i], x === 0 ? 1 : (Math.sin(x) / x) ** 2, 0.0001);
  }
});
