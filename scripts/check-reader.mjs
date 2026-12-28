import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const root = '_build/html/';
for (const file of ['offline.html', 'service-worker.js', 'h5p/embed.html']) {
  assert.ok(existsSync(root + file), file);
}
assert.ok(!existsSync(root + 'build/h5p'));
assert.match(readFileSync(root + 'index.html', 'utf8'), /serviceWorker\.register/);
let quizzes = 0;
const pages = new Set();
for (const file of readdirSync(root, { recursive: true }).filter(f => f.endsWith('.html'))) {
  for (const [frame] of readFileSync(root + file, 'utf8').matchAll(/<iframe\b[^>]*>/gi)) {
    if (frame.includes('/h5p/embed.html')) {
      assert.match(frame, /loading=["']lazy["']/, file);
      quizzes++;
    }
    const page = frame.match(/\/animations\/([\w-]+\.html)/)?.[1];
    if (page) pages.add(page);
  }
}
assert.ok(quizzes >= 14, `Only ${quizzes} chapter quizzes`);
for (const page of readdirSync('animations').filter(f => f.endsWith('.html'))) {
  assert.ok(pages.has(page) && existsSync(root + 'animations/' + page), page);
}
