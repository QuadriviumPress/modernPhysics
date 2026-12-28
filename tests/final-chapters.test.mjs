import test from 'node:test';
import assert from 'node:assert/strict';
import {
  molecular,
  ionize,
  stretch,
  radius,
  lifetimes,
  alphaEnergy,
  missing,
  muon,
  hadrons,
  totals,
} from '../animations/lib/models/molecules-nuclei-particles.js';

const close = (a, b, tol = 1e-10) => assert.ok(Math.abs(a - b) < tol, a + ' differs from ' + b);

test('normalized molecular densities are symmetric with a midpoint node only for the difference', () => {
  for (const d of [1, 2, 6]) {
    close(molecular(0, d, -1), 0);
    assert.ok(molecular(0, d, 1) > 0);
    for (const s of [-1, 1]) close(molecular(-0.8, d, s), molecular(0.8, d, s));
  }
});
test('ionizing nitrogen and oxygen changes bond orders in opposite directions', () => {
  close(ionize(false, 0).order, 3);
  close(ionize(true, 0).order, 2);
  for (const oxygen of [false, true]) close(ionize(oxygen, 1).order, 2.5);
});
test('heavier isotopes lower the frequency and preserve the center of mass', () => {
  for (const m of [1, 2, 3]) {
    const { left, right, ratio } = stretch(0.7, m);
    close(left + m * right, 0);
    close(ratio ** 2, (1 + m) / (2 * m));
    close(stretch(1 / ratio, m).left, stretch(0, m).left);
  }
});
test('eight times the nucleons doubles the radius', () => close(radius(96), 2 * radius(12)));
test('sample histories are reproducible and follow the exponential survival law', () => {
  assert.deepEqual(lifetimes(1), lifetimes(1));
  assert.notDeepEqual(lifetimes(1), lifetimes(2));
  const times = Array.from({ length: 500 }, (_, i) => lifetimes(i + 1)).flat();
  for (const t of [0, 1, 2, 3, 4]) close(times.filter((x) => x > t).length / times.length, 2 ** -t, 0.01);
});
test('two-body recoil gives equal momentum magnitudes', () => {
  close(4 * alphaEnergy, 234 * (4.27 - alphaEnergy));
  close(alphaEnergy, 4.198, 0.001);
});
test('transverse balance cancels both measured components', () => {
  const p = missing(12.4, -5.1);
  close(p.x, -12.4);
  close(p.y, 5.1);
  close(p.magnitude, 13.4, 0.02);
});
test('muon mean decay length includes the Lorentz factor', () => {
  const { gamma, lab, undilated } = muon(300);
  close(gamma, 3.84, 0.01);
  close(lab, 2.45, 0.01);
  close(lab / undilated, gamma);
});
test('valence quarks give the expected charge, baryon number and strangeness', () => {
  assert.deepEqual(
    hadrons.map(([, ...qs]) => totals(qs)),
    [
      [3, 0, 0],
      [3, 0, 1],
      [0, 0, 1],
      [3, 3, 0],
      [0, 3, 0],
      [0, 3, -1],
      [-3, -3, 0],
    ],
  );
});
