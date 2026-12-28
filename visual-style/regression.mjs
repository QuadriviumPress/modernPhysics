// Run from the repository root after gallery:build. No HTTP server required.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { frameHeight } from './catalog.mjs';

const root = '.generated/visual-style';
const baseline = 'visual-style/baseline';
const actual = root + '/actual';
const update = process.argv.includes('--update');
const { entries } = JSON.parse(readFileSync(root + '/inventory.json'));
const figures = entries.filter(e => e.image.endsWith('.svg'));
const failures = [];
const width = 280, height = 210;
mkdirSync(actual, { recursive: true });
if (update) mkdirSync(baseline, { recursive: true });

async function render(page, entry, size) {
  const h = Math.round(frameHeight(entry, size));
  await page.setViewportSize({ width: size, height: h });
  await page.goto('http://gallery.local/animations/' + entry.page);
  await page.waitForSelector('.anim-toggle', { timeout: 4000 });
  const problems = await page.evaluate(async () => {
    const issues = [];
    const slider = document.querySelector('input[type=range]');
    if (slider) {
      slider.valueAsNumber = (Number(slider.min) + Number(slider.max)) / 2;
      slider.dispatchEvent(new Event('input', { bubbles: true }));
    }
    await document.fonts.ready;
    // Readouts may wrap after the first draw. ResizeObserver then clears
    // the backing store and requests another frame even while paused.
    for (let i = 0; i < 5; i++) await new Promise(resolve => requestAnimationFrame(resolve));
    if (document.documentElement.scrollWidth > innerWidth ||
        document.documentElement.scrollHeight > innerHeight) issues.push('overflow');
    const canvas = document.querySelector('.anim-canvas');
    const drawn = canvas instanceof SVGElement ? canvas.childElementCount : canvas.getContext('2d')
      .getImageData(0, 0, canvas.width, canvas.height).data.some(v => v);
    if (canvas.clientHeight < 120 || !drawn) issues.push('empty or collapsed canvas');
    if (document.querySelector('.anim-toggle').textContent !== 'Play') issues.push('motion on');
    return issues;
  });
  if (problems.length) failures.push([entry.page, size, ...problems].join(' '));
  if (size === 640) return page.screenshot();
}

async function tile(input) {
  return sharp(input).resize(width, height, { fit: 'contain', background: 'white' })
    .flatten({ background: 'white' }).removeAlpha().raw().toBuffer();
}

// Compare each half separately. Ignore minor platform rasterization differences.
function changed(before, after) {
  if (before.length !== after.length) return true;
  let count = 0, total = 0;
  for (let i = 0; i < before.length; i++) {
    const delta = Math.abs(before[i] - after[i]);
    if (delta > 32) count++;
    total += delta;
  }
  return count > before.length * .008 || total > before.length * .8;
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ reducedMotion: 'reduce', locale: 'en-US' });
  page.on('pageerror', err => failures.push(page.url() + ' ' + err.message));
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== 'http://gallery.local' || !url.pathname.startsWith('/animations/')) {
      failures.push('Unexpected request ' + url.href);
      return route.abort();
    }
    return route.fulfill({ path: root + url.pathname });
  });
  for (const entry of figures) {
    const file = entry.image.replace(/\.svg$/, '.png');
    const tiles = [await tile(root + '/images/' + entry.image)];
    if (entry.page) {
      await render(page, entry, 320);
      tiles.push(await tile(await render(page, entry, 640)));
    }
    const png = await sharp({ create: { width: width * tiles.length, height, channels: 3, background: 'white' } })
      .composite(tiles.map((input, i) => ({ input, raw: { width, height, channels: 3 }, left: i * width, top: 0 })))
      .png().toBuffer();
    writeFileSync(actual + '/' + file, png);
    const ref = baseline + '/' + file;
    if (update) continue;
    if (!existsSync(ref)) { failures.push('Missing ' + file); continue; }
    const meta = await sharp(ref).metadata();
    if (meta.width !== width * tiles.length || meta.height !== height) {
      failures.push('Layout changed ' + file);
      continue;
    }
    for (const [i, pixels] of tiles.entries()) {
      const before = await sharp(ref).extract({ left: i * width, top: 0, width, height }).removeAlpha().raw().toBuffer();
      if (changed(before, pixels)) failures.push(file + (i ? ' animation' : ' print'));
    }
  }
} finally {
  await browser.close();
}
const names = new Set(figures.map(e => e.image.replace(/\.svg$/, '.png')));
if (existsSync(baseline)) {
  for (const name of readdirSync(baseline)) if (!names.has(name)) failures.push('Obsolete baseline ' + name);
}
if (failures.length) throw Error('Review ' + actual + '\n' + failures.join('\n'));
if (update) {
  for (const file of names) writeFileSync(baseline + '/' + file, readFileSync(actual + '/' + file));
}
console.log(update ? 'Updated' : 'Verified', names.size, 'reference images');
