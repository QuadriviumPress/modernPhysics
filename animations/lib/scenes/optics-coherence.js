import { mount } from '../core/explore.js';
import { TYPE } from '../style.js';
import { line, arrow, dot, label, curve } from '../core/drawing.js';
import { COLORS } from '../core/animlib.js';
import { exposure, phases } from '../models/motion-and-coherence.js';

const { blue, red, green, purple, gray } = COLORS;
const ink = COLORS.ink;
const tau = 2 * Math.PI;

function coherence(n, ctx) {
  const fixed = document.querySelector('select').value === 'fixed';
  const data = exposure(n, fixed);
  label('Wave trains · relative phase', 200, 14, ink, TYPE.title, 650);
  for (let k = 0; k < 6; k++) {
    const x = 20 + k*60;
    const index = (n-1+k) % 64;
    const phase = fixed ? 0 : phases[index];
    if (!k) {
      ctx.fillStyle = '#e3f1fb';
      ctx.fillRect(x, 29, 60, 61);
    }
    line(x, 29, x, 90);
    curve(x, 60, q => 44 - 12*Math.sin(2*tau*q), blue);
    curve(x, 60, q => 75 - 12*Math.sin(2*tau*q + phase), red);
  }
  for (const [y, title, fn] of [[119, 'Current pattern · shaded interval', data.current],
    [188, 'Detector average · ' + n + (n === 1 ? ' interval' : ' intervals'), data.average]]) {
    label(title, 200, y-15);
    const strip = ctx.createLinearGradient(20, 0, 380, 0);
    for (let i = 0; i <= 360; i++) {
      const intensity = fn(i*tau/60);
      strip.addColorStop(i/360, 'rgb(' + [255, 116, 69].map(v => Math.round(v*intensity)).join(',') + ')');
    }
    ctx.fillStyle = strip;
    ctx.fillRect(20, y, 360, 39);
  }
  return 'Average fringe contrast: ' + (100*data.contrast).toFixed(1) + '%';
}

function pairing(progress, ctx) {
  line(200, 6, 200, 232);
  for (const m of [1, 2]) {
    const x = m === 1 ? 20 : 220;
    const h = 96/(2*m);
    const pair = Math.min(m-1, Math.floor(progress*m));
    const y = 85 + h*(pair + progress*m);
    label(m === 1 ? '(a) First minimum' : '(b) Second minimum', x+80, 15, ink, 15, 650);
    label(m === 1 ? 'a sin θ = λ' : 'a sin θ = 2λ', x+80, 35);
    for (let j = 0; j < 2*m; j++) {
      ctx.fillStyle = Math.floor(j/2) === pair ? '#d6eaf7' : '#f0f3f5';
      ctx.fillRect(x, 85 + j*h, 25, h-1);
      label(j+1, x+12, 85 + (j+.5)*h, gray, 13);
    }
    // a = 4λ. Project the lower point onto the upper ray's wavefront.
    const s = m/4, c = Math.sqrt(1-s*s);
    const distance = h*s;
    const u = x+25;
    for (const [i, color] of [blue, red].entries()) {
      const v = y+i*h;
      arrow(u, v, u+78*c, v-78*s, color);
      dot(u, v, color);
    }
    line(u, y, u+distance*c, y+h-distance*s, gray, 1, [3, 2]);
    line(u, y+h, u+distance*c, y+h-distance*s, purple, 4);
    label('Pair spacing a/' + 2*m, x+80, 194);
    arrow(x+75, 213, x+37, 213, blue);
    arrow(x+75, 213, x+113, 213, red);
    label('Σ = 0', x+142, 213, green);
  }
  return 'Extra path (purple) = λ/2  ·  Opposite fields cancel';
}

mount({ coherence, pairing });
