import { TYPE, DASH } from './style.js';
import { COLORS } from './animlib.js';
import { line, arrow, dot, label, curve } from './visual-drawing.js';
import {
  neutron,
  marked,
  spread,
  stationary,
  current,
  bins,
  box,
  potential,
  radial,
  enclosed,
  transitions,
  dipole,
  inversion,
} from './quantum-models.js';

const { blue, red, green, gray, purple, light } = COLORS;
const tau = 2 * Math.PI;
const choice = () => Number(document.querySelector('select').value);
const title = (s) => label(s, 200, 15, COLORS.ink, TYPE.title, 650);
const f = (x) => x.toFixed(2);
const percent = (x) => (100 * x).toFixed(1) + '%';

function gravity(h) {
  const v = choice(),
    { phase, plus } = neutron(h, v);
  title('Gravity and neutron interference');
  const y = 129 - 15 * h;
  arrow(12, 129, 54, 129, gray);
  line(54, 129, 93, y, blue, 3);
  line(93, y, 247, y, blue, 3);
  line(247, y, 286, 129, blue, 3);
  line(54, 129, 286, 129, red, 2, [5, 3]);
  label('Upper path · 5 cm', 170, y - 15, blue);
  label('Reference path', 170, 146, red);
  arrow(286, 129, 345, 77, green);
  arrow(286, 129, 345, 145, purple);
  label('A', 361, 74, green);
  label('B', 361, 145, purple);
  for (const [i, p, c] of [
    [0, plus, green],
    [1, 1 - plus, purple],
  ]) {
    const row = 182 + 32 * i;
    label(i ? 'B' : 'A', 25, row, c);
    line(45, row, 307, row, light, 12);
    line(45, row, 45 + 262 * p, row, c, 12);
    label(percent(p), 353, row, c);
  }
  return 'Height ' + f(h) + ' mm  ·  Phase lag ' + f(phase) + ' rad';
}

function eraser(turn) {
  const erase = choice();
  title('Sorting the same screen distribution');
  const data = (q) => marked(2 * q - 1, tau * turn, erase);
  for (const [y, i, c, text] of [
    [89, 0, blue, 'Group A'],
    [151, 1, red, 'Group B'],
    [216, 2, green, 'All hits'],
  ]) {
    label(text, 48, y - 22, c);
    line(96, y, 386, y);
    curve(
      96,
      290,
      (q) => {
        const [a, b] = data(q);
        return y - 54 * [a, b, a + b][i];
      },
      c,
    );
  }
  label('Screen position', 241, 231);
  return (
    (erase ? 'Erased paths' : 'Path markers') +
    '  ·  Phase ' +
    Math.round(360 * turn) +
    '°  ·  A + B unchanged'
  );
}

function packet(t) {
  const mass = choice(),
    sigma = spread(t, 0.2, mass);
  title('Probability density in the moving frame');
  const X = (x) => 200 + 76 * x;
  line(10, 191, 390, 191);
  for (const n of [-2, -1, 0, 1, 2]) label(n, X(n), 204);
  for (const [s, c] of [
    [0.2, gray],
    [sigma, blue],
  ]) {
    curve(10, 380, (q) => 191 - (27 / s) * Math.exp(-0.5 * ((5 * q - 2.5) / s) ** 2), c, c === gray);
  }
  line(X(-sigma), 42, X(sigma), 42, purple, 2);
  for (const s of [-1, 1]) dot(X(s * sigma), 42, purple, 4);
  label('Initial', 64, 74, gray);
  line(34, 91, 94, 91, gray, 2, [5, 3]);
  label('±1σ', 350, 42, purple);
  label('Distance from center (nm)', 200, 228);
  return f(t) + ' fs  ·  σ = ' + sigma.toFixed(4) + ' nm  ·  Total area = 1';
}

function phase(turn) {
  const n = choice(),
    angle = tau * turn;
  title('One energy eigenstate · n = ' + n);
  for (const [y, key, color, name] of [
    [64, 're', blue, 'Real'],
    [130, 'im', red, 'Imaginary'],
    [211, 'density', green, 'Density'],
  ]) {
    line(96, y, 380, y);
    label(name, 48, y - (key === 'density' ? 17 : 0), color);
    curve(96, 284, (q) => y - (key === 'density' ? 42 : 27) * stationary(q, angle, n)[key], color);
  }
  for (const x of [96, 380]) line(x, 32, x, 211, gray);
  label('0', 96, 228);
  label('Position', 238, 228);
  label('L', 380, 228);
  return 'Et/ℏ = ' + f(2 * turn) + 'π  ·  Density stays fixed';
}

function microscope(change) {
  title('Scanning tunneling microscope');
  const y = 110 - 110 * change;
  line(17, 168, 171, 168, gray, 3);
  for (let i = 0; i < 7; i++) dot(28 + 22 * i, 180, blue, 10);
  for (let i = 0; i < 4; i++) for (let j = 0; j <= i; j++) dot(94 + 20 * j - 10 * i, y - 9 - i * 16, gray, 9);
  arrow(143, y, 143, 167, purple);
  label('Tip', 33, 49);
  label('Gap', 110, (y + 167) / 2, purple);
  label('Sample', 94, 213, blue);
  const Y = (d) => 185 - 140 * current(d);
  for (const i of [0, 0.5, 1]) {
    line(227, 185 - 140 * i, 379, 185 - 140 * i);
    label(i, 207, 185 - 140 * i);
  }
  curve(227, 152, (q) => Y(0.2 * q), green);
  dot(227 + 760 * change, Y(change), red, 5);
  label('I / I₀', 306, 35, green);
  label('0', 227, 201);
  label('0.2', 379, 201);
  label('Extra gap (nm)', 303, 225);
  return 'ΔL = ' + change.toFixed(3) + ' nm  ·  Current = ' + percent(current(change)) + ' of I₀';
}

function correspondence(n) {
  title('Position probabilities · n = ' + n);
  const values = bins(n);
  label('Quantum', 110, 41, blue);
  label('Classical', 286, 41, red);
  for (const i of [3, 13]) line(24 + 22 * i, 59, 24 + 22 * i, 193, gray, 1, [3, 3]);
  for (const [i, b] of values.entries()) {
    const x = 24 + 22 * i;
    line(x + 6, 193, x + 6, 193 - 620 * b.quantum, blue, 9);
    line(x + 16, 193, x + 16, 193 - 620 * b.classical, red, 9);
  }
  line(24, 193, 376, 193);
  for (const n of [-1, 0, 1]) label(n, 200 + 110 * n, 206);
  label('Position / classical amplitude', 200, 229);
  const outside = 1 - values.slice(3, 13).reduce((a, b) => a + b.quantum, 0);
  return 'Beyond the classical turning points: ' + percent(outside);
}

function quantumDot(z) {
  const y = choice(),
    energies = box(z, y);
  title('Electron in a rectangular box');
  const H = 12 * z;
  for (const [dx, dy] of [
    [0, 0],
    [5 * y, -3 * y],
  ]) {
    for (const r of [0, 1]) {
      line(24 + dx, 184 + dy - H * r, 104 + dx, 184 + dy - H * r, blue, 2);
      line(24 + dx + 80 * r, 184 + dy, 24 + dx + 80 * r, 184 + dy - H, blue, 2);
    }
  }
  for (const x of [24, 104]) for (const v of [184, 184 - H]) line(x, v, x + 5 * y, v - 3 * y, blue, 2);
  label('5 × ' + y + ' × ' + f(z) + ' nm', 86, 211, blue);
  label('Energy (meV)', 282, 41);
  for (const [i, name] of ['211', '121', '112'].entries()) {
    const x = 202 + 72 * i,
      Y = 184 - 2 * (energies[i] - 30);
    line(x, 57, x, 184);
    // At equal lateral widths, 211 and 121 share one curve in print.
    const colors = [blue, y === 5 ? blue : purple, red];
    const patterns = [DASH.solid, y === 5 ? DASH.solid : DASH.dotted, DASH.dashed];
    line(x - 29, Y, x + 29, Y, colors[i], 3, patterns[i]);
    label(name, x, 200);
    label(energies[i].toFixed(1), x, 222);
  }
  return 'Distinct energies among these states: ' + new Set(energies.map(f)).size;
}

function barrier(r, ctx) {
  const l = choice(),
    X = (x) => 44 + x * 28,
    Y = (v) => 120 - 135 * v;
  title('Coulomb potential and angular momentum');
  for (const v of [-0.5, 0, 0.5]) {
    line(44, Y(v), 380, Y(v));
    label(v, 22, Y(v));
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(44, 46, 336, 150);
  ctx.clip();
  for (const [k, c] of [
    [0, gray],
    [l, blue],
  ])
    curve(44, 336, (q) => Y(potential(Math.max(0.01, 12 * q), k)), c, c === gray);
  line(X(r), 46, X(r), 196, purple, 1, [3, 3]);
  dot(X(r), Y(potential(r, l)), purple, 5);
  ctx.restore();
  label('Effective', 228, 35, blue);
  label('Bare', 329, 35, gray);
  for (const x of [0, 3, 6, 9, 12]) label(x, X(x), 207);
  label('Radius (Bohr radii)', 212, 229);
  return 'r = ' + f(r) + ' a₀  ·  Effective energy ' + potential(r, l).toFixed(3) + ' Hartree';
}

function hydrogenShell(r) {
  title('Hydrogen 1s · density and shell probability');
  for (const [base, fn, c, name, scale] of [
    [112, (x) => Math.exp(-2 * x), blue, 'Local density', 66],
    [206, radial, green, 'Radial probability', 120],
  ]) {
    label(name, 280, base - 62, c);
    line(32, base, 372, base);
    curve(32, 340, (q) => base - scale * fn(5 * q), c);
    dot(32 + 68 * r, base - scale * fn(r), c, 5);
  }
  line(32 + 68 * r, 38, 32 + 68 * r, 206, purple, 1, [4, 3]);
  for (let x = 0; x <= 5; x++) label(x + 'a₀', 32 + 68 * x, 225);
  return 'Radius ' + f(r) + ' a₀  ·  Probability inside ' + percent(enclosed(r));
}

function selection(i) {
  const state = transitions[i],
    [from, m, to, k] = state;
  const { dl, dm, allowed } = dipole(state);
  title('Electric dipole emission · spin unchanged');
  const X = (s) => 96 + 103 * 'spd'.indexOf(s[1]),
    Y = (n) => 219 - 41 * n;
  for (const n of [1, 2, 3, 4]) {
    label('n = ' + n, 31, Y(n));
    for (const letter of 'spd'.slice(0, n)) {
      const x = X(n + letter);
      line(x - 31, Y(n), x + 31, Y(n), gray, 2);
    }
  }
  for (const l of 'spd') label(l, X('1' + l), 34);
  const x = X(from),
    y = Y(from[0]),
    u = X(to),
    v = Y(to[0]);
  dot(x, y, blue, 5);
  if (allowed) arrow(x, y + 5, u, v - 4, green);
  else line(x, y + 5, u, v - 4, red, 2, [4, 3]);
  dot(u, v, allowed ? green : red, 4);
  label(from + ' (m = ' + m + ')   →   ' + to + ' (m = ' + k + ')', 200, 212);
  return 'Δℓ = ' + dl + '  ·  Δm = ' + dm + '  ·  ' + (allowed ? 'Allowed' : 'Forbidden in E1');
}

function laser(upper) {
  title('Population inversion · 100 atoms');
  for (const four of [false, true]) {
    const x = four ? 297 : 103,
      lower = four ? 0 : 100 - upper;
    label(four ? 'Four levels' : 'Three levels', x, 42);
    for (const [y, n] of [
      [66, 0],
      [105, upper],
      [four ? 156 : 188, lower],
      ...(four ? [[188, 100 - upper]] : []),
    ]) {
      line(x - 70, y, x + 70, y, gray, 1.5);
      if (n) line(x - 70, y - 6, x - 70 + n * 1.4, y - 6, blue, 7);
      label(n, x + 85, y, blue, 13);
    }
    arrow(x - 57, 185, x - 57, 69, purple);
    arrow(x + 40, 69, x + 40, 95, gray);
    arrow(x, 108, x, four ? 146 : 178, red);
    if (four) arrow(x + 40, 159, x + 40, 178, gray);
    const delta = inversion(upper, four);
    label('ΔN = ' + delta, x, 219, delta > 0 ? green : gray, TYPE.title, 650);
  }
  return upper + ' excited  ·  Inversion: ' + (upper > 50 ? 'both' : upper ? 'four-level only' : 'neither');
}

export const quantum = {
  gravity,
  eraser,
  packet,
  phase,
  microscope,
  correspondence,
  quantumDot,
  barrier,
  hydrogenShell,
  selection,
  laser,
};
