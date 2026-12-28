import test from 'node:test';
import assert from 'node:assert/strict';
import {
  neutron,
  marked,
  spread,
  stationary,
  current,
  bins,
  box,
  potential,
  radial,
  enclosed,
  dipole,
  transitions,
  inversion,
} from '../animations/lib/quantum-models.js';

const close = (a, b, tol = 1e-10) => assert.ok(Math.abs(a - b) < tol, a + ' differs from ' + b);

test('neutron phase scales with height over speed', () => {
  close(neutron(0, 1000).plus, 1);
  close(neutron(2, 2000).phase, neutron(1, 1000).phase);
  close(neutron(2, 2000).phase, 7.79, 0.01);
});

test('erasing the marker changes only the conditional distributions', () => {
  for (const x of [-0.5, 0, 0.2])
    for (const phase of [0, 1, Math.PI]) {
      const [a, b] = marked(x, phase, true);
      const [c, d] = marked(x, phase, false);
      close(a + b, c + d);
      close(c, d);
      close(marked(x, phase + Math.PI, true)[0], b);
    }
});

test('initial width, mass dependence and stationary probability', () => {
  close(spread(0, 0.2, 1), 0.2);
  close(spread(5, 0.2, 1), 1.461, 0.001);
  close(spread(5, 0.2, 1836), 0.2, 0.00001);
  for (const n of [1, 2, 3, 4])
    for (const angle of [0, 1, 2]) {
      const { re, im, density } = stationary(0.27, angle, n);
      close(re * re + im * im, density);
    }
});

test('equal STM displacements multiply the current by the same factor', () => {
  close(current(0.1), 1 / 7.8, 0.001);
  close(current(0.2), current(0.1) ** 2);
});

test('integrated oscillator probabilities converge toward classical bins', () => {
  const error = (n) => bins(n).reduce((s, b) => s + Math.abs(b.quantum - b.classical), 0);
  close(
    bins(0)
      .slice(3, 13)
      .reduce((s, b) => s + b.quantum, 0),
    0.84270079,
    0.00001,
  );
  close(
    bins(50).reduce((s, b) => s + b.classical, 0),
    1,
  );
  assert.ok(error(50) < error(0) / 4);
});

test('box geometry determines which permutation pair shares an energy', () => {
  const cube = box(5, 5);
  cube.forEach((e) => close(e, 90.24));
  const [a, b, c] = box(10, 5);
  close(a, b);
  close(c, 45.12);
  close(box(7, 7)[1], box(7, 7)[2]);
});

test('Coulomb minima and the hydrogen ground-state radial distribution', () => {
  for (const l of [1, 2, 3]) {
    const x = l * (l + 1);
    close(potential(x, l), -1 / (2 * x));
    assert.ok(potential(x - 0.1, l) > potential(x, l));
    assert.ok(potential(x + 0.1, l) > potential(x, l));
  }
  close(enclosed(1), 0.32332358, 1e-7);
  for (const x of [0.5, 1, 3])
    close((enclosed(x + 0.00001) - enclosed(x - 0.00001)) / 0.00002, radial(x), 1e-8);
});

test('electric dipole examples check both orbital and magnetic changes', () => {
  assert.deepEqual(
    transitions.map((s) => dipole(s).allowed),
    [true, false, true, false, false, true],
  );
});

test('population inversion requires a majority only in the three-level model', () => {
  close(inversion(50, false), 0);
  close(inversion(51, false), 2);
  close(inversion(1, true), 1);
});
