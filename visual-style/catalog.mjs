import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';

const read = file => readFileSync(file, 'utf8');
const tests = readdirSync('tests').filter(name => name.endsWith('.test.mjs'))
  .map(name => ['tests/' + name, read('tests/' + name)]);

// Iframe heights set by plugins/simulation.css, in CSS pixels.
export function frameHeight({ aspect, layout }, width) {
  if (layout === 'derivation') return width <= 640 ? 790 : 480;
  const [w, h] = aspect.split(':').map(Number);
  return Math.max(360, width * h / w);
}

// A test importing a model is a pointer for reviewers, not proof that it
// exercises every export or every scene using the module.
export function describe({ image, page, label, alt }) {
  const baseline = 'visual-style/baseline/' + image.replace(/\.svg$/, '.png');
  const common = {
    id: label || image,
    concept: basename(image).replace(/^ch\d+-/, '').replace(/\.\w+$/, '').replaceAll('-', ' '),
    baseline: image.endsWith('.svg') && existsSync(baseline) ? baseline : null,
    alt
  };
  if (!page) return common;
  const html = read('animations/' + page);
  const script = html.match(/<script type="module" src="([^"]+)"/)?.[1];
  if (!script) throw Error('Missing scene module in ' + page);
  const scene = join('animations', script);
  const source = read(scene);
  const models = [...source.matchAll(/from ['"](\.\.\/models\/[^'"]+)['"]/g)]
    .map(match => join(dirname(scene), match[1]));
  const modelTests = tests.filter(([, content]) => models.some(path => content.includes("from '../" + path + "'") || content.includes('from "../' + path + '"')))
    .map(([file]) => file);
  const labels = new Map([...html.matchAll(/<label for="([^"]+)">([^<]+)<\/label>/g)]
    .map(([, id, name]) => [id, name]));
  const controls = [...html.matchAll(/<(input|select|button)\b([^>]*)>([^<]*)/g)]
    .map(([, tag, attrs, text]) => ({
      type: attrs.match(/type="([^"]+)"/)?.[1] || tag,
      name: attrs.match(/aria-label="([^"]+)"/)?.[1] || text.trim() || labels.get(attrs.match(/id="([^"]+)"/)?.[1])
    }));
  const key = html.match(/data-scene="([^"]+)"/)?.[1];
  // Continuous diagrams create controls inside their scene factory.
  const factory = source.match(new RegExp("'" + key + "': (\\w+)"))?.[1];
  if (factory) {
    const body = source.split('function ' + factory + '(')[1].split('\n}')[0];
    for (const [, type, name] of body.matchAll(/(range|select)Control\( '([^']+)'/g)) {
      controls.push({ type, name });
    }
  }
  controls.push({ type: 'button', name: 'Play / Pause' });
  return { ...common, concept: html.match(/<title>([^<]+)<\/title>/)[1],
    scene, key, models, modelTests, controls };
}
