import { mount } from '../core/explore.js';
import { TYPE, WIDTH, DASH } from '../style.js';
import { COLORS } from '../core/animlib.js';
import { line, dot, label, curve } from '../core/drawing.js';
import { intensity, coating, envelope } from '../models/frames-and-photons.js';

const { blue, red, green, purple, gray } = COLORS;
const tau = 2 * Math.PI;
const choice = (id) => Number(document.getElementById(id).value);
const title = (text, x = 200) => label(text, x, 15, COLORS.ink, TYPE.title, 650);
const fmt = (n) => n.toFixed(2);

function balance(turns, ctx) {
  title('Two equal fields · intensity in units of I₀');
  const y = (q) => 184 - 32 * q;
  for (const n of [0, 2, 4]) label(n, 23, y(n));
  const f = (q) => intensity(3 * q, tau * turns);
  // A continuous fill avoids seams between adjacent columns at fractional zoom.
  const fill = ctx.createLinearGradient(0, y(4), 0, y(0));
  fill.addColorStop(0.5, COLORS.excess);
  fill.addColorStop(0.5, COLORS.deficit);
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(40, y(2));
  let sum = 0;
  for (let i = 0; i <= 342; i++) {
    const I = f(i / 342);
    ctx.lineTo(40 + i, y(I));
    if (i < 342) sum += I;
  }
  ctx.lineTo(382, y(2));
  ctx.fill();
  line(40, y(2), 382, y(2), gray, WIDTH.axis, DASH.dashed);
  line(40, y(0), 382, y(0));
  curve(40, 342, (q) => y(f(q)), blue);
  label('Excess', 95, 208, blue);
  label('Deficit', 200, 208, '#99441b');
  label('Mean = 2', 313, 208, gray);
  label('Position across three fringe periods', 208, 231);
  return (
    'Phase ' + Math.round(turns * 360) + '°  ·  Integrated intensity / width = ' + fmt(sum / 342) + ' I₀'
  );
}

function designer(d) {
  const n = choice('index');
  const { a, re, im, R } = coating(n, d, 550);
  title('Reflected fields at 550 nm');
  curve(20, 360, (q) => 63 - 124 * a * Math.cos(tau * 3 * q), blue);
  curve(20, 360, (q) => 63 - 124 * (re * Math.cos(tau * 3 * q) - im * Math.sin(tau * 3 * q)), red, true);
  label('Front surface', 99, 103, blue);
  label('All deeper returns', 285, 103, red);
  const Y = (r) => 202 - 1450 * r;
  for (const r of [0, 0.04]) {
    label(100 * r + '%', 22, Y(r));
    line(44, Y(r), 374, Y(r));
  }
  label('Reflectance', 204, 125, green);
  curve(44, 330, (q) => Y(coating(n, d, 400 + 300 * q).R), green);
  line(209, 137, 209, 202, gray, 1, [3, 3]);
  dot(209, Y(R), purple, 5);
  for (const w of [400, 550, 700]) label(w + ' nm', 44 + 1.1 * (w - 400), 224);
  return d.toFixed(1) + ' nm film  ·  Reflection at 550 nm = ' + fmt(100 * R) + '%';
}

function orders(a) {
  const d = choice('separation');
  title('Diffraction envelope and interference');
  const env = (m) => envelope(m, a, d);
  const I = (m) => env(m) * Math.cos(Math.PI * m) ** 2;
  const missing = [];
  for (let m = -6; m <= 6; m++) {
    const x = 200 + 29 * m;
    const absent = m !== 0 && (Math.abs(m) * Math.round(10 * a)) % (10 * d) === 0;
    if (absent && m > 0) missing.push('±' + m);
    line(x, 51, x, 179);
    label(m, x, 196, absent ? red : gray, 14, absent ? 750 : 500);
    if (absent) {
      line(x - 5, 174, x + 5, 184, red, 2);
      line(x - 5, 184, x + 5, 174, red, 2);
    }
  }
  curve(26, 348, (q) => 179 - 130 * I(12 * q - 6), blue);
  curve(26, 348, (q) => 179 - 130 * env(12 * q - 6), purple, true);
  label('a = ' + a.toFixed(1) + ' μm  ·  d/a = ' + fmt(d / a), 200, 36, purple);
  label('Order coordinate  d sin θ / λ', 200, 225);
  return 'Missing orders in view: ' + (missing.join(', ') || 'none');
}

mount({ balance, designer, orders });
