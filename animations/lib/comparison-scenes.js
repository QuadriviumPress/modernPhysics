import { TYPE, WIDTH, DASH } from './style.js';
import { COLORS } from './animlib.js';
import { line, arrow, dot, label, curve } from './visual-drawing.js';
import { gamma } from './optics-relativity.js';
import {
  drift,
  transform,
  twins,
  velocity,
  available,
  intensity,
  coating,
  envelope,
  wavelengthPM,
  pair,
} from './comparison-models.js';

const { blue, red, green, purple, light, gray } = COLORS;
const tau = 2 * Math.PI;
const choice = (id) => Number(document.getElementById(id).value);
const title = (text, x = 200) => label(text, x, 15, COLORS.ink, TYPE.title, 650);
const fmt = (n) => n.toFixed(2);

function seasonal(t) {
  const length = choice('length');
  title('Predicted drift from the annual mean');
  const a = tau * t;
  for (let i = 0; i < 60; i++)
    dot(75 + 48 * Math.sin((i * tau) / 60), 118 - 48 * Math.cos((i * tau) / 60), gray, 1);
  const x = 75 + 48 * Math.sin(a),
    y = 118 - 48 * Math.cos(a);
  dot(75, 118, COLORS.orange, 10);
  arrow(x, y, x + 27 * Math.cos(a), y + 27 * Math.sin(a), blue);
  dot(x, y, blue, 6);
  label('Earth’s orbit', 75, 194, blue);
  arrow(38, 215, 112, 215, gray);
  label('Solar motion', 75, 231, gray);
  for (const d of [-0.4, 0, 0.4]) {
    line(173, 125 - 155 * d, 381, 125 - 155 * d);
    label(d, 151, 125 - 155 * d);
  }
  label('Length only · fringes', 276, 41, red);
  curve(173, 208, (q) => 125 - 155 * drift(q, length), red);
  line(173, 125, 381, 125, green, 2, [5, 4]);
  dot(173 + 208 * t, 125 - 155 * drift(t, length), red, 5);
  for (const m of [0, 6, 12]) label(m, 173 + (208 * m) / 12, 204);
  label('Months · relativity (dashed)', 275, 228, green);
  return 'Month ' + (12 * t).toFixed(1) + '  ·  Length only ' + fmt(drift(t, length)) + '  ·  Relativity 0';
}

function grids(b, ctx) {
  for (const lorentz of [false, true]) {
    const x = lorentz ? 299 : 101;
    title(lorentz ? 'Lorentz' : 'Galilean', x);
    const map = (u, t) => {
      const [X, T] = transform(u, t, b, lorentz);
      return [x + 32 * X, 176 - 32 * T];
    };
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - 94, 35, 188, 152);
    ctx.clip();
    for (let i = -12; i <= 12; i++) {
      line(...map(i, -14), ...map(i, 14));
      line(...map(-14, i), ...map(14, i));
    }
    arrow(x, 176, x, 39, gray);
    arrow(x - 91, 176, x + 91, 176, gray);
    for (const sign of [-1, 1]) {
      const end = map(sign * 1.4, 1.4);
      line(x, 176, ...end, blue, 3);
      dot(...end, red);
    }
    ctx.restore();
    label('ct′', x + 16, 41);
    label('x′', x + 84, 190);
    label(lorentz ? 'c  ←     →  c' : fmt(1 + b) + 'c  ←     →  ' + fmt(1 - b) + 'c', x, 218, blue);
  }
  return 'Frame speed ' + fmt(b) + 'c  ·  Red dots mark the same two events';
}

function turnaround(t) {
  const { x, proper, assigned } = twins(t);
  const Y = (v) => 211 - 18 * v;
  title('Earth frame · years and light-years');
  for (const v of [0, 5, 10]) {
    label(v, 23, Y(v));
    line(40, Y(v), 139, Y(v));
  }
  line(45, 211, 45, 31, blue, 3);
  line(45, 211, 117, 121, red, 3);
  line(117, 121, 45, 31, red, 3);
  for (const v of [1.8, 8.2]) line(45, Y(v), 117, 121, purple, 1, [4, 3]);
  line(45, Y(assigned), 45 + 18 * x, Y(t), purple, 3);
  dot(45, Y(assigned), purple, 5);
  dot(45, Y(t), blue, 4);
  dot(45 + 18 * x, Y(t), red, 5);
  label('Earth', 46, 228, blue);
  label('Star', 117, 228, red);
  label('Alice on Earth', 268, 50, blue);
  label(fmt(t) + ' yr', 268, 74, blue, 20, 650);
  label('Bob aboard ship', 268, 111, red);
  label(fmt(proper) + ' yr', 268, 135, red, 20, 650);
  label('Earth time Bob assigns', 268, 173, purple);
  label(fmt(assigned) + ' yr', 268, 197, purple, 20, 650);
  return t === 5
    ? 'Turnaround · assigned time jumps from 1.80 to 8.20 yr'
    : (t < 5 ? 'Outbound' : 'Inbound') + '  ·  Distance from Earth ' + fmt(x) + ' ly';
}

function launch(t) {
  const u = choice('projectile'),
    v = choice('ship'),
    w = velocity(v, u);
  title('Positions at ' + fmt(t) + ' lab seconds');
  const X = (q) => 22 + 184 * q * t;
  line(X(1), 35, X(1), 207, light, 1, [4, 3]);
  dot(X(1), 207, purple, 4);
  for (const [y, name, s, color] of [
    [63, 'Ship', v, gray],
    [121, 'Galilean', u + v, red],
    [179, 'Relativistic', w, blue],
  ]) {
    label(name + '  ·  ' + fmt(s) + 'c', 100, y - 18, color);
    line(22, y, 380, y);
    if (s * t > 0.04) arrow(22, y, X(s), y, color);
    dot(X(s), y, color, 5);
  }
  label('Launch', 34, 222);
  label('Light front', Math.max(127, X(1)), 222, gray);
  return 'Projectile in ship frame ' + fmt(u) + 'c  ·  Lab ' + fmt(w) + 'c';
}

function sticking(t) {
  const b = choice('speed'),
    M = 2 * gamma(b);
  title('Center-of-momentum frame');
  const r = Math.max(0, 1 - 2 * t);
  for (const s of [-1, 1]) {
    const x = 200 + s * (13 + 168 * b * r);
    if (r > 0) arrow(x + 16 * s, 51, x - 9 * s, 51, gray);
    dot(x, 77, s < 0 ? blue : red, 13);
    label('m', x, 77, 'white', 15, 650);
  }
  label(r ? 'Approaching at ' + fmt(b) + 'c each' : 'At rest together · M = ' + fmt(M) + 'm', 200, 114);
  const split = 26 + (348 * 2) / M;
  line(26, 157, split, 157, blue, 18);
  line(split, 157, 374, 157, purple, 18);
  label('Rest energies · 2mc²', 104, 190, blue);
  label(r ? 'Kinetic energy' : 'Internal energy', 295, 190, purple);
  label(fmt(M - 2) + ' mc²', 295, 213, purple);
  return (r ? 'Approaching' : 'Joined') + '  ·  System mass ' + fmt(M) + 'm';
}

function collider(t) {
  const K = choice('budget');
  title('Same total kinetic energy · ' + K + ' mc²');
  for (const fixed of [true, false]) {
    const y = fixed ? 70 : 166;
    const b = Math.sqrt(1 - (1 + K / (fixed ? 1 : 2)) ** -2);
    const center = fixed ? Math.sqrt(K / (K + 2)) : 0;
    const extra = available(K, fixed);
    label(fixed ? 'Fixed target' : 'Opposing beams', 101, y - 27);
    line(15, y, 190, y);
    for (const sign of [-1, 1]) {
      const v = fixed && sign === 1 ? 0 : -sign * b;
      const x = 102 + 80 * (2 * t - 1) * (t < 0.5 ? v : center);
      if (t < 0.5) dot(x, y, sign < 0 ? blue : red, 7);
      else dot(x, y, purple, 11);
    }
    label('Extra CM energy', 293, y - 27, green);
    line(213, y, 373, y, light, 13);
    line(213, y, 213 + (160 * extra) / K, y, green, 13);
    label(fmt(extra) + ' mc²', 293, y + 24, green);
    label('CM speed ' + fmt(center) + 'c', 101, y + 24, gray);
  }
  return (
    (t < 0.5 ? 'Before' : 'After') +
    '  ·  Available: fixed ' +
    Math.round((100 * available(K, true)) / K) +
    '%  ·  collider 100%'
  );
}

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

function braking(t) {
  const V = choice('voltage'),
    f = choice('loss');
  const E = V * f,
    cut = wavelengthPM(V);
  title('One electron in an X-ray tube');
  dot(166, 97, purple, 12);
  label('+', 166, 96, 'white', 16, 700);
  label('Nucleus', 166, 120, purple);
  const before = Math.min(1, 2 * t),
    after = Math.max(0, 2 * t - 1);
  line(24, 62, 157, 62, light, 2);
  const dx = 116 * Math.sqrt(1 - f);
  line(157, 62, 157 + dx, 62 + 0.54 * dx, light, 2);
  dot(24 + 133 * before + dx * after, 62 + 0.54 * dx * after, blue, 6);
  label('e⁻ · ' + (t < 0.5 ? V : V - E) + ' keV', 73, 39, blue);
  if (after > 0) {
    const x = 157 + 176 * after;
    curve(x - 14, 28, (q) => 52 - 16 * after + 5 * Math.sin(2 * tau * q), red);
  }
  label('γ · ' + E + ' keV', 337, 77, red);
  // Kramers continuum: energy per wavelength ∝ (λ/λmin − 1)/λ⁴.
  const Y = (r) => 206 - (65 * Math.max(0, r - 1)) / r ** 4 / (27 / 256);
  const X = (r) => 26 + 83 * r;
  line(26, 206, 383, 206);
  curve(26, 357, (q) => Y(Math.max(1, (q * 357) / 83)), green);
  line(X(1), 137, X(1), 206, gray, 1, [3, 3]);
  dot(X(1 / f), Y(1 / f), red, 5);
  label('Cutoff', X(1), 224);
  label('Wavelength →', 292, 224);
  label('Continuum', 318, 151, green);
  return (
    (t < 0.5 ? 'Before' : 'Emitted') +
    '  ·  λ = ' +
    fmt(wavelengthPM(E)) +
    ' pm  ·  λ min = ' +
    fmt(cut) +
    ' pm'
  );
}

function recoil(E) {
  const nucleus = choice('nucleus');
  const { p, q, recoil } = pair(E, nucleus);
  title('Momentum balance · MeV/c');
  const X = (v) => 24 + (348 * v) / E;
  label('Incoming photon  ' + fmt(E), 200, 46, blue);
  arrow(24, 67, 372, 67, blue);
  label('Electron + positron  ' + p.toFixed(3), 200, 99, green);
  arrow(24, 120, X(p / 2), 120, green);
  arrow(X(p / 2), 120, X(p), 120, green);
  line(372, 69, 372, 145, gray, 1, [3, 3]);
  if (nucleus) arrow(X(p), 120, 372, 120, purple);
  else line(X(p), 120, 372, 120, red, 2, [3, 3]);
  label(
    (nucleus ? 'Nuclear recoil' : 'Missing momentum') + '  ' + q.toFixed(3),
    200,
    151,
    nucleus ? purple : red,
    16,
    650,
  );
  label('Rest 1.022 MeV  +  kinetic  +  recoil', 200, 188);
  label(
    (E - 1.022 - recoil).toFixed(6) + ' MeV kinetic  ·  ' + (recoil * 1e6).toFixed(3) + ' eV recoil',
    200,
    215,
  );
  return fmt(E) + ' MeV photon  ·  ' + (nucleus ? 'Both totals conserved' : 'Impossible in vacuum');
}

export const comparisons = {
  seasonal,
  grids,
  turnaround,
  launch,
  sticking,
  collider,
  balance,
  designer,
  orders,
  braking,
  recoil,
};
