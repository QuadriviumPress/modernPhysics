import assert from 'node:assert/strict';
import test from 'node:test';
import {
  wavelength,
  wellProbability,
  stepFlux,
  multiplets,
  ionDensity,
  ionEnergy,
  deflection,
  screening,
} from '../animations/lib/models/atomic.js';

const close = (a, b, eps = 1e-10) => assert.ok(Math.abs(a - b) < eps, a + ' differs from ' + b);

test('quadrupling accelerating voltage halves the de Broglie wavelength', () => {
  close(wavelength(100), 0.1226);
  close(wavelength(400), wavelength(100) / 2);
});

test('well eigenstates give equal probabilities in both halves', () => {
  for (let n = 1; n <= 4; n++) {
    close(wellProbability(n, 1), 1);
    close(wellProbability(n, 0.5), 0.5);
    close(wellProbability(n, 0.25) + wellProbability(n, 0.75), 1);
  }
});

test('step transmission includes the velocity ratio', () => {
  for (let i = 0; i < 100; i++) {
    const { R, T, density, speed } = stepFlux(i / 100);
    close(R + T, 1);
    close(T, speed * density);
  }
  close(stepFlux(0.5).R, 0.02944, 0.00001);
});

test('Cartesian and angular oscillator counts agree without spin', () => {
  for (let n = 0; n <= 8; n++) {
    close(
      multiplets(n).reduce((count, l) => count + 2 * l + 1, 0),
      ((n + 1) * (n + 2)) / 2,
    );
  }
});

test('hydrogenic peaks contract with charge and the binding energy grows quadratically', () => {
  close(ionEnergy(2), 54.4);
  for (let Z = 1; Z <= 6; Z++) {
    const peak = ionDensity(Z, 1 / Z);
    close(peak, Z * ionDensity(1, 1));
    for (const x of [0.99, 1.01]) assert.ok(ionDensity(Z, x / Z) < peak);
  }
});

test('field gradient causes acceleration followed by uniform drift', () => {
  const atExit = deflection(0.5, 10, 480);
  close(atExit, 0.281, 0.001);
  close(deflection(1, 10, 480), 3 * atExit);
  close(deflection(1, 10, 960), (3 * atExit) / 4);
  close(deflection(1, 0, 480), 0);
});

test('Slater weights reproduce sodium and chlorine without self screening', () => {
  close(screening(11).same, 0);
  close(screening(11).effective, 2.2);
  close(screening(17).effective, 6.1);
  close(screening(18).effective, 6.75);
});
