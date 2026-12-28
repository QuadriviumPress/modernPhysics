import test from 'node:test';
import assert from 'node:assert/strict';
import { describe } from '../visual-style/catalog.mjs';

test('the catalog locates dynamic controls, shared models and related tests', () => {
  const entry = describe({ page: 'ch04-huygens-principle.html', image: 'ch04-huygens-principle.svg' });
  assert.equal(entry.key, 'huygens');
  assert.deepEqual(entry.controls.map(c => c.type), ['range', 'button']);
  assert.ok(entry.models.includes('animations/lib/models/optics-relativity.js'));
  assert.ok(entry.modelTests.includes('tests/optics-relativity.test.mjs'));
});

test('a static image has no scene dependency', () => {
  const entry = describe({ image: 'historical-example.jpg', label: 'fig:example' });
  assert.equal(entry.id, 'fig:example');
  assert.equal(entry.baseline, null);
  assert.equal(entry.scene, undefined);
});
