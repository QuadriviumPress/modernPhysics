import assert from 'node:assert/strict';
import test from 'node:test';
import { endMatterIssues } from '../scripts/validate-project.mjs';

test('end matter requires review, conceptual questions, ordered problems, and difficulty tags', () => {
  const valid = `## Check Your Understanding

1. Question?

## Conceptual Questions

1. Why?

## Problems

:::{exercise}
:label: ex-one

*(Moderate)*

Solve it.
:::
`;
  assert.deepEqual(endMatterIssues(valid), []);
  assert.match(endMatterIssues(valid.replace('*(Moderate)*\n\n', '')).join('\n'), /difficulty tags cover 0 of 1/);
  assert.match(endMatterIssues(valid.replace('## Conceptual Questions', '## Discussion')).join('\n'), /Conceptual Questions/);
});
