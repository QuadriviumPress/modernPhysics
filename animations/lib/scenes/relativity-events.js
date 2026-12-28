import { mount } from '../core/explore.js';
import { TYPE, WIDTH, DASH } from '../style.js';
import { COLORS } from '../core/animlib.js';
import { line, arrow, dot, label, curve } from '../core/drawing.js';
import { events, gamma, race } from '../models/optics-relativity.js';

const { blue, red, purple, green, gray, light } = COLORS;
const ink = COLORS.ink;
const choice = (id) => document.getElementById(id).value;
const title = (text) => label(text, 200, 14, ink, TYPE.title, 650);

function ether(t) {
  const { along, across, x, y, origin: position } = race(t);
  title('Hypothetical ether frame · v = 0.60c');
  const origin = 32 + 60 * position;
  const turn = 32 + 60 * race(across / 2).origin;
  line(32, 114, turn, 54, red, WIDTH.primary, DASH.dashed);
  line(turn, 54, 32 + 60 * race(across).origin, 114, red, WIDTH.primary, DASH.dashed);
  line(origin, 114, origin, 54, gray, 2);
  line(origin, 114, origin + 60, 114, gray, 2);
  line(origin - 10, 54, origin + 10, 54, gray, 4);
  line(origin + 60, 104, origin + 60, 124, gray, 4);
  arrow(origin - 12, 140, origin + 38, 140, gray);
  dot(origin, 114 - 60 * y, red, 6);
  dot(origin + 60 * x, 114, blue, 4);
  label('Equal arms L', 317, 58);
  label('Time in L/c', 317, 84, gray);
  for (const [name, end, row, color] of [
    ['Across', across, 172, red],
    ['Along', along, 210, blue]
  ]) {
    label(name, 42, row, color);
    line(85, row, 85 + 70 * end, row, light, 7);
    line(85, row, 85 + 70 * Math.min(end, t), row, color, 7);
    label(end.toFixed(3), 351, row, color);
  }
  return (
    't = ' +
    t.toFixed(3) +
    ' L/c  ·  ' +
    (t < across ? 'Both in flight' : t < along ? 'Across returned first' : 'Both returned')
  );
}

function aberration(t) {
  const sun = choice('frame') === 'sun';
  const beta = Number(choice('speed'));
  const dx = 135 * beta;
  const base = 92 + (sun ? dx * t : 0);
  const ray = 92 + dx - (sun ? 0 : dx * t);
  title((sun ? 'Sun' : 'Earth') + ' frame · Galilean model');
  line(92 + dx, 42, sun ? 92 + dx : 92, 177, light, 2, [3, 3]);
  for (const side of [-10, 10]) line(base + side, 177, base + dx + side, 42, gray, 3);
  line(base - 14, 177, base + 14, 177, ink, 5);
  dot(ray, 42 + 135 * t, purple, 6);
  if (sun) arrow(base - 25, 197, base + 25, 197, green);
  label(sun ? 'Moving telescope' : 'Stationary telescope', 112, 222);
  line(211, 37, 211, 222);
  label('Incoming light', 304, 46);
  arrow(321, 76, 321, 170, blue);
  label('c', 342, 122, blue);
  if (!sun) {
    arrow(321, 170, 321 - 94 * beta, 170, green);
    arrow(321, 76, 321 - 94 * beta, 170, purple);
    label('−v', 300, 188, green);
  }
  label(sun ? 'Vertical ray' : 'Tilt toward +x', 304, 219, purple);
  return beta < 0.001 ? 'Earth orbit · tilt ≈ 20.6″' : 'Exaggerated tilt · tan θ = v/c = ' + beta.toFixed(2);
}

function radar(t) {
  title('Radar time · D = 300 m');
  const x = 112 + 169 * (1 - Math.abs(1 - t));
  const y = 198 - 74 * t;
  for (const [name, u] of [
    ['Amy', 112],
    ['Mirror', 281]
  ]) {
    label(name, u, 34);
    line(u, 48, u, 202, light, 4);
  }
  line(112, 198, 281, 124, blue, 2);
  line(281, 124, 112, 50, purple, 2);
  line(112, 124, 281, 124, green, 1.5, [4, 3]);
  for (const [u, v, text] of [
    [112, 198, 'Send · 0'],
    [281, 124, 'Reflect · 1'],
    [112, 50, 'Receive · 2']
  ]) {
    dot(u, v, ink);
    label(text, u === 112 ? 54 : 339, v);
  }
  label('1 μs', 72, 124, green);
  line(112, y, x, y, gray, 1, [3, 3]);
  dot(112, y, green, 5);
  dot(x, y, red, 6);
  label('Time increases upward ↑', 200, 226, gray);
  return 'Amy’s clock: ' + t.toFixed(2) + ' μs  ·  Midpoint = 1.00 μs';
}

function ship(x, y, color) {
  line(x - 15, y, x + 9, y, color, 12);
  line(x + 8, y - 5, x + 17, y, color, 4);
  line(x + 8, y + 5, x + 17, y, color, 4);
  dot(x + 4, y, 'white', 3);
}

function bell(beta) {
  const stretch = gamma(beta);
  // Constant coordinate acceleration in S. The second row is the
  // inertial comparison after switching off both engines at this lab time.
  const start = 43 + 242 * beta * beta;
  title('Identical acceleration in the lab');
  for (const [x, y, d] of [
    [start, 65, 120],
    [48, 172, 120 * stretch]
  ]) {
    line(x, y, x + d, y, red, 2);
    ship(x, y, blue);
    ship(x + d, y, blue);
    label(y === 65 ? 'L₀' : stretch.toFixed(2) + ' L₀', x + d / 2, y + 21, red);
  }
  line(12, 110, 388, 110);
  label('If engines stop now · final rest frame', 200, 133, ink, 15, 600);
  line(48, 209, 168, 209, gray, 2, [4, 3]);
  label('Unstretched string', 258, 210, gray);
  return 'v = ' + beta.toFixed(2) + 'c  ·  Required extension ' + ((stretch - 1) * 100).toFixed(1) + '%';
}

function order(beta) {
  const { x, ct, interval } = events(beta);
  const X = (v) => 69 + v * 0.27,
    Y = (v) => 125 - v * 0.27;
  title('Event 2 relative to event 1');
  line(30, 125, 370, 125, gray);
  line(69, 30, 69, 220, gray);
  label('ct′ (m)', 36, 37);
  label('x′ (m)', 364, 143);
  for (const sign of [-1, 1]) line(69, 125, X(330), Y(sign * 330), light, 2, [4, 3]);
  dot(69, 125, blue, 5);
  label('1', 53, 143, blue);
  line(X(x), 125, X(x), Y(ct), purple, 1.5, [4, 3]);
  dot(X(x), Y(ct), red, 6);
  label('2', X(x) - 16, Y(ct) - 9, red, TYPE.title, 650);
  label('v/c = ' + beta.toFixed(2), 320, 36);
  label('x′ = ' + x.toFixed(1) + ' m', 320, 59);
  label('Δs² = ' + Math.round(interval).toLocaleString('en-US') + ' m²', 200, 225, green);
  return (
    'Δt′ = ' +
    (ct / 300).toFixed(3) +
    ' μs  ·  ' +
    (ct === 0 ? 'Simultaneous' : ct > 0 ? '1 before 2' : '2 before 1')
  );
}

function shell(beta) {
  const E = gamma(beta),
    p = -beta * E;
  title('One particle · different observers');
  const X = (q) => 200 + 82 * q,
    Y = (q) => 192 - 74 * q;
  line(200, 42, 200, 192, gray);
  line(32, 192, 368, 192, gray);
  for (const sign of [-1, 1]) line(200, 192, X(sign * 2), Y(2), light, 2, [4, 4]);
  curve(36, 328, (q) => Y(Math.hypot(1, 4 * q - 2)), blue);
  for (const q of [-2, -1, 0, 1, 2]) label(q, X(q), 205);
  label('pₓ/(mc)', 200, 227);
  label('E/(mc²)', 200, 32);
  for (const q of [1, 2]) label(q, 183, Y(q) - 8, gray);
  line(X(p), 192, X(p), Y(E), red, 1.5, [4, 3]);
  dot(X(p), Y(E), red, 6);
  label('E₀ = mc²', p > 0 ? 103 : 297, 153, green);
  return 'v/c = ' + beta.toFixed(2) + '  ·  pₓ/(mc) = ' + p.toFixed(3) + '  ·  E/(mc²) = ' + E.toFixed(3);
}

function box(t) {
  const energy = Number(choice('energy'));
  title('Two photons · equal and opposite momenta');
  const q = 1 - Math.abs(1 - t);
  for (const x of [41, 359]) line(x, 49, x, 137, gray, 5);
  for (const y of [49, 137]) line(41, y, 359, y, light, 2);
  for (const [f, y, color] of [
    [q, 75, blue],
    [1 - q, 111, red]
  ]) {
    const x = 47 + 306 * f;
    dot(x, y, color, 5);
    const dir = (y === 75 ? 1 : -1) * (t < 1 || t === 2 ? 1 : -1);
    const length = 26 * energy;
    const tail = Math.max(47, Math.min(353 - length, x - length / 2));
    arrow(dir > 0 ? tail : tail + length, y, dir > 0 ? tail + length : tail, y, color);
  }
  label('Total momentum = 0', 200, 160, green);
  label('Each photon: m = 0', 200, 187);
  label('Pair: M = 2E/c²', 200, 216, purple, 17, 650);
  return 'Energy per photon ' + energy + ' eV  ·  Pair mass ' + 2 * energy + ' eV/c²';
}

mount({ ether, aberration, radar, bell, order, shell, box });
