import assert from 'node:assert/strict';
import test from 'node:test';
import { startLoop } from '../animations/lib/core/animlib.js';

test('paused animations redraw on demand and resume without a time jump', t => {
  const frames = [];
  const times = [];
  const controls = new EventTarget();
  controls.appendChild = button => { controls.button = button; };
  const canvas = {
    getContext: () => ({ setTransform() {}, clearRect() {} }),
    getBoundingClientRect: () => ({ width: 300, height: 200 })
  };
  const document = new EventTarget();
  document.createElement = () => new EventTarget();
  let resize;
  const globals = {
    document,
    window: Object.assign(new EventTarget(), { matchMedia: () => ({ matches: true }), devicePixelRatio: 2 }),
    ResizeObserver: class {
      constructor(callback) { resize = callback; }
      observe() {}
    },
    requestAnimationFrame: callback => frames.push(callback)
  };
  for (const [key, value] of Object.entries(globals)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    t.after(() => {
      if (original) Object.defineProperty(globalThis, key, original);
      else delete globalThis[key];
    });
    Object.defineProperty(globalThis, key, { configurable: true, value });
  }
  const tick = now => {
    assert.equal(frames.length, 1);
    frames.shift()(now);
  };
  startLoop({ canvas, controls, draw: (_, time) => times.push(time) });
  assert.equal(canvas.width, 600);
  assert.equal(controls.button.textContent, 'Play');
  tick(0);
  assert.equal(frames.length, 0);
  controls.dispatchEvent(new Event('input'));
  controls.dispatchEvent(new Event('change'));
  tick(500);
  resize();
  tick(800);
  assert.equal(frames.length, 0);
  controls.button.dispatchEvent(new Event('click'));
  tick(1000);
  tick(1250);
  document.dispatchEvent(new Event('visibilitychange'));
  tick(9000);
  controls.button.dispatchEvent(new Event('click'));
  tick(9500);
  assert.equal(frames.length, 0);
  assert.deepEqual(times, [0, 0, 0, 0, 0.25, 0.25, 0.25]);
});
