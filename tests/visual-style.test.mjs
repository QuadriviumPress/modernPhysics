import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { COLORS, CYCLE, ROLES, WIDTH, TYPE, DASH } from '../animations/lib/style.js';

test('every drawing role and series resolves to a palette color', () => {
  const palette = new Set(Object.values(COLORS));
  for (const value of palette) assert.match(value, /^#[a-f0-9]{6}$/i);
  for (const color of [...CYCLE, ...Object.values(ROLES)]) assert.ok(palette.has(color));
  assert.equal(new Set(CYCLE).size, CYCLE.length);
  assert.ok(WIDTH.resultant > WIDTH.primary && WIDTH.primary > WIDTH.secondary);
  assert.ok(TYPE.title > TYPE.label && TYPE.label >= TYPE.tick);
  assert.deepEqual(DASH.solid, []);
  for (const pattern of [DASH.dashed, DASH.dotted]) {
    assert.equal(pattern.length, 2);
    assert.ok(pattern.every(v => v > 0));
  }
});

test('figure and animation sources use shared series colors and font families', () => {
  const literals = [...CYCLE, COLORS.ink, COLORS.gray, COLORS.light];
  for (const dir of ['animations', 'scripts/figures']) {
    for (const name of readdirSync(dir, { recursive: true })) {
      if (!/\.(html|js|css|py)$/.test(name) || ['style.js', 'style.css', 'brand_assets.py'].includes(name.split('/').pop())) continue;
      const path = dir + '/' + name;
      const source = readFileSync(path, 'utf8');
      for (const hex of literals) assert.ok(!source.toLowerCase().includes(hex), path + ' duplicates ' + hex);
      if (dir.startsWith('animations')) assert.doesNotMatch(source, /px\s+(?:sans-serif|system-ui)/, path);
    }
  }
});
