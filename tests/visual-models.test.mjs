import test from 'node:test';
import assert from 'node:assert/strict';
import { shift, endpoints, energy, speed, bounce, exposure } from '../animations/lib/models/motion-and-coherence.js';

const close = (a, b) => assert.ok(Math.abs(a-b) < 1e-12, a + ' differs from ' + b);

test('rotation exchanges the two arms and the midpoint gives half the predicted shift', () => {
  close(shift(0), 0);
  close(shift(45), .185);
  close(shift(90), .37);
});

test('simultaneous cuts give the contracted length at every slider setting', () => {
  for (let i = 0; i <= 80; i++) {
    const [left, right] = endpoints(i/20);
    close(right-left, 4);
  }
  close(endpoints(2)[0], 1.5);
  close(endpoints(4)[1], 4.3);
});

test('both particles obey the Lorentz velocity transformation before and after contact', () => {
  for (const a of [true, false]) {
    for (const t of [-1, 1]) {
      const lab = bounce(false, a, t);
      const prime = bounce(true, a, t);
      close(prime.vx, (lab.vx-.6)/(1-.6*lab.vx));
      close(prime.vy, .8*lab.vy/(1-.6*lab.vx));
      close(lab.y, lab.vy*t);
      close(prime.x, prime.vx*t);
    }
  }
});

test('equal momentum strips increase in area and reproduce the worked example', () => {
  close(speed(4/3), .8);
  close(energy(4/3), 2/3);
  for (let i = 1; i < 9; i++) {
    assert.ok(energy((i+1)/3)-energy(i/3) > energy(i/3)-energy((i-1)/3));
  }
});

test('the detector averages instantaneous intensities on a fixed brightness scale', () => {
  for (const fixed of [true, false]) {
    for (const delta of [0, .9, Math.PI]) {
      let sum = 0;
      for (let n = 1; n <= 64; n++) {
        const pattern = exposure(n, fixed);
        sum += pattern.current(delta);
        close(pattern.average(delta), sum/n);
        if (fixed) close(pattern.contrast, 1);
      }
    }
  }
  assert.ok(exposure(64, false).contrast < .2);
});
