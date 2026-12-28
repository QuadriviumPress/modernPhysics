import { TYPE, WIDTH, DASH } from './style.js';
import { COLORS } from './animlib.js';
import { line, arrow, dot, label, curve } from './visual-drawing.js';
import { events, film, gamma, race, slitProfile, visibility } from './optics-relativity.js';

const { blue, red, purple, green, gray, light } = COLORS;
const ink = COLORS.ink;
const tau = Math.PI * 2;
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

function rings(wavelength, ctx) {
  const wedge = choice('shape') === 'wedge';
  document.getElementById('radius').hidden = wedge;
  document.getElementById('gap').hidden = !wedge;
  const transmitted = choice('view') === 'transmitted';
  const R = Number(choice('radius')),
    D = Number(choice('gap'));
  // Horizontal radius 2 mm, R in metres, D in micrometres. Return nm.
  const thickness = (q) => (wedge ? D * 1000 * q : (2000 * q * q) / R);
  title(wedge ? 'Air wedge · straight fringes' : 'Newton’s rings · circular fringes');
  label('Air gap (enlarged)', 96, 53);
  line(12, 148, 180, 148, gray, 5);
  curve(12, 168, (q) => 145 - thickness(wedge ? q : 2 * q - 1) * 0.017, blue);
  label(wedge ? 'Plate' : 'Lens', 96, 79, blue);
  label(wedge ? 'D = ' + D + ' μm' : 'R = ' + R + ' m', 96, 177, gray);
  label(transmitted ? 'Transmission' : 'Reflection', 295, 218);
  const gradient = wedge
    ? ctx.createLinearGradient(205, 0, 385, 0)
    : ctx.createRadialGradient(295, 119, 0, 295, 119, 128);
  for (let i = 0; i <= 600; i++) {
    const q = i / 600;
    const value = film(thickness(wedge ? q : (q * 128) / 90), wavelength, transmitted);
    gradient.addColorStop(q, 'rgb(' + [245, 186, 84].map((v) => Math.round(10 + v * value)).join(',') + ')');
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(205, 29, 180, 180);
  label('λ = ' + wavelength + ' nm', 96, 216);
  return wedge
    ? 'Fringe spacing Δx/L = ' + (wavelength / (2000 * D)).toFixed(3)
    : 'First dark ring in reflection: ' + Math.sqrt((wavelength * R) / 1000).toFixed(3) + ' mm';
}

function strip(ctx, x, y, width, height, fn) {
  const gradient = ctx.createLinearGradient(x, 0, x + width, 0);
  for (let i = 0; i <= width; i++) {
    const f = fn(i / width);
    gradient.addColorStop(i / width, 'rgb(' + [255, 126, 71].map((v) => Math.round(v * f)).join(',') + ')');
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(x, y, width, height);
}

function spatial(width, ctx) {
  const pinhole = choice('aperture') === 'pinhole';
  const w = pinhole ? Math.min(0.05, width) : width;
  title('Independent points on an extended source');
  label('Source', 50, 43);
  label('Two slits', 140, 43);
  label('Individual patterns', 285, 43);
  line(50, 109 - 48 * width, 50, 109 + 48 * width, light, 9);
  if (pinhole) {
    line(59, 56, 59, 105, gray, 4);
    line(59, 113, 59, 162, gray, 4);
  }
  for (let i = 0; i < 5; i++) {
    const offset = ((i - 2) * w) / 4;
    const y = 109 + 96 * offset;
    dot(50, y, blue, 4);
    for (const v of [84, 134]) line(50, y, 140, v, light);
    strip(ctx, 186, 57 + 22 * i, 196, 17, (q) => (1 + Math.cos(tau * (5 * q + offset))) / 2);
  }
  for (const [a, b] of [
    [58, 80],
    [88, 130],
    [138, 163]
  ])
    line(140, a, 140, b, gray, 5);
  label('Average over the full admitted width', 200, 185);
  strip(ctx, 18, 200, 364, 30, (q) => (1 + visibility(w) * Math.cos(tau * 5 * q)) / 2);
  return (
    'Admitted width ' + w.toFixed(2) + ' λ/d  ·  Contrast ' + (100 * Math.abs(visibility(w))).toFixed(1) + '%'
  );
}

function fresnel(z, ctx) {
  // a = 0.50 mm, λ = 500 nm. Logarithmic travel keeps both limits accessible.
  const L = 0.0625 * 2 ** z;
  const F = 0.5 / L;
  const values = slitProfile(F);
  const peak = Math.max(...values);
  const intensity = (q) => values[Math.round(q * 320)] / peak;
  title('Single slit · a = 0.50 mm · λ = 500 nm');
  strip(ctx, 40, 36, 320, 35, intensity);
  line(40, 188, 360, 188, gray);
  line(40, 82, 40, 188, gray);
  label('1', 26, 86);
  label('0', 26, 188);
  for (let i = -4; i <= 4; i++) label(i, 200 + 40 * i, 201);
  curve(40, 320, (q) => 188 - 102 * intensity(q), blue);
  label('Scaled position ax/(λL)', 200, 226);
  return (
    'L = ' +
    Number(L.toPrecision(4)) +
    ' m  ·  F = ' +
    F.toFixed(3) +
    (F >= 1 ? '  ·  Near field' : F < 0.1 ? '  ·  Far field' : '  ·  Transition')
  );
}

function cell(t, ctx) {
  const E = Number(choice('photon'));
  const absorbed = E >= 1.1;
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

export const scenes = { ether, aberration, radar, bell, order, shell, box, rings, spatial, fresnel, cell };
