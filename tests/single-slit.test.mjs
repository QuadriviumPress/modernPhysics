import assert from 'node:assert/strict';
import test from 'node:test';
import { angleForPhase, chainPoint, edgePhase, fieldRatio, intensityRatio } from '../animations/lib/models/single-slit.js';

const close = (x, y, tolerance = 1e-9) => assert.ok(Math.abs(x - y) < tolerance, x + ' differs from ' + y);

test('minima fall where the edge path difference is a whole number of wavelengths', () => {
  for (const width of [5, 10, 20]) for (const m of [1, 2, 3]) {
    const angle = angleForPhase(2 * Math.PI * m, width, .5);
    close(width * Math.sin(angle * Math.PI / 180), m * .5);
    close(intensityRatio(edgePhase(angle, width, .5)), 0);
  }
  close(intensityRatio(0), 1);
});

test('the chord of the phasor arc reproduces the signed field while its length stays fixed', () => {
  for (const beta of [0, 1e-6, .4, 2.4, Math.PI, 2 * Math.PI]) {
    const [x0, y0] = chainPoint(0, beta, 1), [x1, y1] = chainPoint(1, beta, 1);
    close(y0, y1);
    close(x1 - x0, fieldRatio(beta));
    let length = 0;
    for (let k = 0; k < 1000; k++) {
      const [a, b] = chainPoint(k / 1000, beta, 1), [c, d] = chainPoint((k + 1) / 1000, beta, 1);
      length += Math.hypot(c - a, d - b);
    }
    close(length, 1, 1e-5);
  }
});
