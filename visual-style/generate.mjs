// Bundle the book's style for standalone animation pages and offline exports.
import { readFileSync, writeFileSync } from 'node:fs';

const style = JSON.parse(readFileSync(new URL('style.json', import.meta.url)));
const { colors, controls, type, strokes, roles, cycle } = style;
const family = type.families.map(name => name.includes(' ') ? '"' + name + '"' : name).join(', ');
const roleColors = Object.fromEntries(Object.entries(roles).map(([role, name]) => [role, colors[name]]));
const variables = {
  family, ink: colors[controls.text], paper: colors.paper, gray: colors.gray,
  accent: colors[controls.accent], surface: controls.surface, border: controls.border,
  radius: controls.radiusPx + 'px', height: controls.minHeightPx + 'px',
  control: type.screenPx.control + 'px', tick: type.screenPx.tick + 'px', title: type.screenPx.title + 'px'
};
const exports = {
  COLORS: colors, ROLES: roleColors, CYCLE: cycle.map(name => colors[name]),
  FAMILY: family, TYPE: type.screenPx, WIDTH: strokes.screenPx, DASH: strokes.dash
};
const header = '/* Generated from visual-style/style.json by npm run style:generate */\n';
const files = {
  js: Object.entries(exports).map(([name, value]) => `export const ${name} = ${JSON.stringify(value)};\n`).join(''),
  css: ':root {\n' + Object.entries(variables).map(([name, value]) => `  --mp-${name}: ${value};\n`).join('') + '}\n'
};
for (const [extension, content] of Object.entries(files)) {
  const file = new URL('../animations/lib/style.' + extension, import.meta.url);
  if (process.argv.includes('--check')) {
    if (readFileSync(file, 'utf8') !== header + content) throw Error('Run npm run style:generate');
  } else writeFileSync(file, header + content);
}
