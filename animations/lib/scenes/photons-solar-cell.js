import { aboveGap } from "../models/atomic.js";
import { mount } from '../core/explore.js';
import { TYPE } from '../style.js';
import { COLORS } from '../core/animlib.js';
import { line, arrow, dot, label } from '../core/drawing.js';

const { blue, red, purple, green, gray } = COLORS;
const ink = COLORS.ink;
const choice = (id) => document.getElementById(id).value;
const title = (text) => label(text, 200, 14, ink, TYPE.title, 650);

function cell(t, ctx) {
  const E = Number(choice('photon'));
  const absorbed = aboveGap(E, 1.1);
  title('Photovoltaic junction · gap 1.1 eV');
  for (const [x, fill, name] of [
    [44, '#dbeefa', 'n type'],
    [200, '#fbe4da', 'p type']
  ]) {
    ctx.fillStyle = fill;
    ctx.fillRect(x, 61, 156, 99);
    label(name, x + 78, 76);
  }
  line(200, 61, 200, 160, gray, 1, [3, 3]);
  arrow(163, 143, 237, 143, green);
  label('Field', 132, 143, green);
  for (const x of [44, 356]) {
    line(x, 61, x, 160, ink, 5);
    line(x, 111, x, 206, gray, 2);
    line(x, 206, 200, 206, gray, 2);
  }
  ctx.fillStyle = '#f6e0b2';
  ctx.fillRect(160, 191, 80, 30);
  label('Load', 200, 180);
  if (t < 1 || (!absorbed && t < 1.85)) {
    const y = 34 + 77 * t;
    arrow(200, y - 13, 200, y, purple);
    label(E + ' eV', 247, 39, purple);
  }
  if (absorbed && t >= 1) {
    const d = 10 + Math.min(1, t - 1) * 140;
    if (t < 2) {
      dot(200 - d, 111, blue, 8);
      label('−', 200 - d, 110, 'white', 14, 700);
      dot(200 + d, 111, red, 8);
      label('+', 200 + d, 110, 'white', 14, 700);
    }
    if (t >= 2) {
      const path = [
        [44, 111],
        [44, 206],
        [356, 206],
        [356, 111]
      ];
      const u = Math.min(2.999, (t - 2) * 1.5);
      const i = Math.floor(u);
      const [x, y] = path[i],
        [v, w] = path[i + 1];
      if (t < 4) {
        dot(350, 111, red, 8);
        label('+', 350, 110, 'white', 14, 700);
        dot(x + (v - x) * (u - i), y + (w - y) * (u - i), blue, 5);
      }
      arrow(85, 183, 137, 183, blue);
      label('e⁻', 70, 182, blue);
    }
  }
  if (t === 4 && absorbed) return 'Circuit complete · electron fills the hole';
  return t < 1
    ? 'Incoming photon: ' + E + ' eV'
    : !absorbed
      ? 'Below gap · no electron–hole pair'
      : t < 2
        ? 'Electron moves left · hole moves right'
        : 'Electron flow through the external load';
}

mount({ cell });
