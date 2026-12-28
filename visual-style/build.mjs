import { describe } from './catalog.mjs';
// Run from the book root. Keep review artifacts out of the published site.
import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const out = '.generated/visual-style';
const read = path => readFileSync(path, 'utf8');
const files = (dir, pattern) => readdirSync(dir).filter(name => pattern.test(name)).sort();
const entries = [];
for (const chapter of files('chapters', /^ch-.*\.md$/)) {
  const lines = read('chapters/' + chapter).split(/\r?\n/);
  for (const [i, line] of lines.entries()) {
    const match = line.match(/^\s*[`:]{3,}\{(animation|figure)\}\s+(\S+)/);
    if (!match) continue;
    const [, kind, arg] = match;
    const options = {};
    for (const next of lines.slice(i + 1)) {
      const field = next.match(/^\s*:([\w-]+):\s*(.*)$/);
      if (!field) break;
      options[field[1]] = field[2].trim();
    }
    const id = kind === 'animation' ? arg.replace(/\.html$/, '') : null;
    const image = (id ? options.figure || id + '.svg' : arg).split('/').pop();
    const page = id && id + '.html';
    const css = page && read('animations/' + page).match(/href="lib\/(\w+\.css)"/)?.[1];
    const aspect = page && (options.aspect || '2:1');
    if (page && (!css || !['4:3', '2:1', '1:1'].includes(aspect))) {
      throw Error('Check animation layout for ' + page);
    }
    entries.push({ chapter: chapter.slice(3, 5), source: chapter + ':' + (i + 1),
      label: options.label, ...describe({ image, page, label: options.label, alt: options.alt }), page, image, aspect, css,
      layout: options.class === 'animation-derivation' ? 'derivation' : undefined });
  }
}

const images = new Set(entries.map(e => e.image));
const pages = new Set(entries.map(e => e.page).filter(Boolean));
const unused = [
  ...files('images', /^ch.*\.svg$/).filter(file => !images.has(file)),
  ...files('animations', /\.html$/).filter(file => !pages.has(file))
];
if (!entries.length || unused.length) throw Error('Check chapter coverage: ' + unused.join(', '));

// Count distinct files containing each literal. Gradients can produce many shades.
function scan(paths) {
  const counts = new Map();
  const assets = {};
  for (const path of paths) {
    const source = read(path);
    const colors = [...new Set((source.match(/#[\da-f]{6}\b/gi) || []).map(c => c.toLowerCase()))].sort();
    for (const c of colors) counts.set(c, (counts.get(c) || 0) + 1);
    assets[path] = { colors, widths: [...new Set(Array.from(
      source.matchAll(/(?:stroke-width:\s*|lineWidth\s*[:=]\s*)([\d.]+)/g), m => Number(m[1])
    ))].sort((a,b) => a-b) };
  }
  return { files: paths.length, mostFrequent: [...counts].sort((a,b) => b[1]-a[1]).slice(0,12), assets };
}

const inventory = {
  entries,
  svg: scan([...images].filter(f => f.endsWith('.svg')).map(f => 'images/' + f)),
  animation: scan([...pages].map(f => 'animations/' + f).concat(
    readdirSync('animations/lib', { recursive: true }).filter(f => /\.(css|js)$/.test(f)).map(f => 'animations/lib/' + f)))
};
mkdirSync(out + '/images', { recursive: true });
for (const file of images) cpSync('images/' + file, out + '/images/' + file);
cpSync('animations', out + '/animations', { recursive: true });
writeFileSync(out + '/inventory.json', JSON.stringify(inventory, null, 2) + '\n');
cpSync('visual-style/style.json', out + '/style.json');
cpSync('visual-style/reference-gallery.html', out + '/index.html');
console.log(entries.length, 'placements,', pages.size, 'animations,', inventory.svg.files, 'SVGs');
console.log('Gallery at .generated/visual-style/index.html. Run npm run gallery to view at http://127.0.0.1:8765/');
