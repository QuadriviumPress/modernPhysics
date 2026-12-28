// Exercise the same self-contained pages that the book embeds.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { frameHeight } from './catalog.mjs';

const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
const root = '.generated/visual-style';
const { entries } = JSON.parse(readFileSync(root + '/inventory.json'));
const browser = await chromium.launch();
const errors = [];
const coverage = {};
try {
  const page = await browser.newPage({ reducedMotion: 'reduce', locale: 'en-US' });
  page.setDefaultTimeout(4000);
  page.on('pageerror', error => errors.push(page.url() + ' ' + error.message));
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== 'http://gallery.local' || !url.pathname.startsWith('/animations/')) return route.abort();
    return route.fulfill({ path: root + url.pathname });
  });
  await page.addInitScript(() => {
    const proto = CanvasRenderingContext2D.prototype;
    const draw = proto.fillText;
    proto.fillText = function (text, ...args) {
      if (/NaN|Infinity|undefined/.test(text)) throw Error(text);
      return draw.call(this, text, ...args);
    };
  });
  for (const entry of entries.filter(e => e.page)) {
    const { page: file, controls: expected } = entry;
    try {
      await page.goto('http://gallery.local/animations/' + file);
      const play = page.locator('.anim-toggle');
      assert.equal(await play.innerText(), 'Play');
      for (const width of [320, 512, 768, 1280]) {
        await page.setViewportSize({ width, height: Math.round(frameHeight(entry, width)) });
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
          document.documentElement.scrollHeight <= innerHeight && document.querySelector('.anim-canvas').clientHeight >= 120), 'overflow at ' + width);
      }
      // At 200% zoom a 1280 × 720 reader has 640 × 360 CSS pixels. A
      // derivation keeps its taller frame and scrolls with the chapter.
      await page.setViewportSize({ width: 640, height: entry.layout ? frameHeight(entry, 640) : 360 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
        document.documentElement.scrollHeight <= innerHeight), 'zoom reflow');
      await page.addScriptTag({ path: axe });
      const audit = async () => {
        const violations = await page.evaluate(async () => (await axe.run(document, { preload: false,
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] }
        })).violations.map(v => v.id + ' ' + v.nodes.map(n => n.target)));
        if (violations.length) errors.push(file + ' ' + violations.join(', '));
      };
      await audit();
      assert.ok(await page.locator('.anim-canvas').getAttribute('aria-label'));
      const controls = page.locator('input:visible,select:visible,button:visible');
      assert.equal(await page.locator('input,select,button').count(), expected.length, 'inventory controls');
      const names = [];
      const conditional = await page.locator('select:not(:visible)').elementHandles();
      // Hold the elements. A final step may reveal controls and shift positions.
      for (const control of await controls.elementHandles()) {
        await page.keyboard.press('Tab');
        assert.ok(await control.evaluate(el => el === document.activeElement), 'tab order');
        const { type, name, options, value } = await control.evaluate(el => ({
          type: el.type, name: el.getAttribute('aria-label') || el.labels?.[0]?.innerText || el.innerText,
          options: Array.from(el.options || [], option => option.value), value: el.value
        }));
        assert.ok(name.trim(), 'unnamed ' + type);
        names.push(name.trim());
        const check = async () => {
          await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
          assert.doesNotMatch(await page.locator('body').innerText(), /NaN|Infinity|undefined/);
        };
        if (type === 'range') {
          await control.press('Home');
          await check();
          await control.evaluate(el => {
            el.valueAsNumber = (+el.min + +el.max) / 2;
            el.dispatchEvent(new Event('input', { bubbles: true }));
          });
          await check();
          await control.press('End');
          await check();
          await control.press('Home');
        } else if (options.length) {
          for (const option of [...options, value]) {
            await control.selectOption(option);
            await check();
            for (const child of conditional) {
              if (!await child.isVisible()) continue;
              const original = await child.inputValue();
              names.push(await child.getAttribute('aria-label'));
              for (const choice of await child.evaluate(el => Array.from(el.options, o => o.value))) {
                await child.selectOption(choice);
                await check();
              }
              await child.selectOption(original);
            }
          }
        } else {
          const toggle = await control.evaluate(el => el.matches('.anim-toggle'));
          const slider = page.locator('input[data-duration]');
          const restart = toggle && await slider.count();
          if (restart) await slider.evaluate(el => {
            el.value = el.max;
            el.dispatchEvent(new Event('input', { bubbles: true }));
          });
          await control.press('Space');
          await check();
          const seek = await control.getAttribute('data-value');
          if (seek && seek !== 'next') assert.equal(Number(await page.locator('input[type=range]').inputValue()), Number(seek));
          if (toggle) {
            if (restart) assert.ok(await slider.evaluate(el => el.valueAsNumber < Number(el.max)), 'restart');
            assert.equal(await play.innerText(), 'Pause');
            await play.press('Space');
            assert.equal(await play.innerText(), 'Play');
          } else if (type === 'checkbox') await control.press('Space');
        }
      }
      if (entry.layout === 'derivation') {
        // The last step reveals its own sliders and buttons.
        await page.locator('input[data-duration]').press('End');
        await audit();
        for (const slider of await page.locator('input[type=range]:visible:not([data-duration])').all()) {
          for (const key of ['Home', 'End', 'ArrowLeft']) {
            await slider.press(key);
            assert.doesNotMatch(await page.locator('body').innerText(), /NaN|Infinity|undefined/);
          }
        }
        for (const button of await page.locator('.derivation-text button').all()) await button.press('Space');
      }
      coverage[file] = names;
    } catch (error) {
      errors.push(file + ' ' + error.message);
    }
  }
} finally {
  await browser.close();
}
if (errors.length) throw Error(errors.join('\n'));
console.log('Verified keyboard, controls and accessibility on', Object.keys(coverage).length, 'pages');
