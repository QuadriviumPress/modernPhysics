import { mount } from '../core/explore.js';
import { TYPE } from '../style.js';
import { COLORS } from '../core/animlib.js';
import { line, dot, label, curve } from '../core/drawing.js';
import { wavelength, wellProbability, stepFlux, multiplets, ionDensity, ionEnergy, deflection, screening } from '../models/atomic.js';

const { blue, red, green, purple, gray, light } = COLORS;
const title = (s) => label(s, 200, 15, COLORS.ink, TYPE.title, 650);
const option = (id) => Number(document.getElementById(id).value);
const f = (x) => x.toFixed(2);

function electronWave(V) {
  const w = wavelength(V);
  title('Electron wave and crystal spacing');
  const X = (x) => 27 + 570 * x;
  for (let i = 0; i <= 3; i++) {
    line(X(0.2 * i), 43, X(0.2 * i), 180, light, 2);
    dot(X(0.2 * i), 178, purple, 8);
    label((0.2 * i).toFixed(1), X(0.2 * i), 201);
  }
  curve(27, 342, (q) => 106 - 37 * Math.cos((2 * Math.PI * 0.6 * q) / w), blue);
  line(27, 51, X(w), 51, green, 2);
  for (const x of [27, X(w)]) dot(x, 51, green);
  label('One wavelength', 267, 50, green);
  label('Position (nm) · planes 0.20 nm apart', 200, 225);
  return V + ' V  ·  λ = ' + w.toFixed(4) + ' nm  ·  ' + f(0.6 / w) + ' cycles';
}

function dispersion(k) {
  const linear = option('law');
  const omega = (x) => (linear ? x : x * x);
  const slope = linear ? 1 : 2 * k;
  const X = (x) => 39 + 176 * x,
    Y = (y) => 200 - 40 * y;
  title('Dispersion in scaled units');
  for (const n of [0, 1, 2]) {
    line(X(n), 40, X(n), 200);
    line(39, Y(2 * n), 391, Y(2 * n));
    label(n, X(n), 214);
    label(2 * n, 23, Y(2 * n));
  }
  label('ω', 19, 22);
  label('Wave number k', 208, 229);
  curve(39, 352, (q) => Y(omega(2 * q)), gray);
  line(39, 200, X(k), Y(omega(k)), blue, 3);
  const a = Math.max(k / 2, k - 0.4),
    b = Math.min(2, k + 0.4);
  line(X(a), Y(omega(k) + slope * (a - k)), X(b), Y(omega(k) + slope * (b - k)), red, 2, [5, 3]);
  dot(X(k), Y(omega(k)), purple, 5);
  label('Phase · origin slope', 129, 60, blue);
  label('Group · tangent', 129, 83, red);
  return 'k = ' + f(k) + '  ·  Phase speed ' + f(omega(k) / k) + '  ·  Group speed ' + f(slope);
}

function well(x) {
  const n = option('state');
  title('Probability to the left of the guide');
  const Y = (q) => 188 - 127 * Math.sin(n * Math.PI * q) ** 2;
  for (let i = 0; i < 340 * x; i++) line(30 + i, 188, 30 + i, Y(i / 340), '#a6d4ed', 1.3);
  curve(30, 340, Y, blue);
  line(30, 188, 370, 188, gray);
  for (const a of [30, 370]) line(a, 42, a, 188, gray, 2);
  line(30 + 340 * x, 42, 30 + 340 * x, 188, purple, 2);
  dot(30 + 340 * x, Y(x), purple, 4);
  for (const [i, s] of ['0', 'L/4', 'L/2', '3L/4', 'L'].entries()) label(s, 30 + 85 * i, 207);
  label('Position in the well', 200, 229);
  return 'x/L = ' + f(x) + '  ·  Integrated probability ' + (100 * wellProbability(n, x)).toFixed(1) + '%';
}

function flux(r) {
  const { speed, density, R, T } = stepFlux(r);
  title('Transmitted beam relative to incident beam');
  for (const [i, name, value, c] of [
    [0, 'Density', density, blue],
    [1, 'Speed', speed, purple],
    [2, 'Flux', T, green],
  ]) {
    const y = 62 + 43 * i;
    label(name, 44, y, c);
    line(91, y, 331, y, light, 12);
    line(91, y, 91 + 60 * value, y, c, 12);
    label(f(value), 363, y, c);
  }
  line(151, 37, 151, 166, gray, 1, [4, 3]);
  label('1', 151, 178);
  line(30, 209, 30 + 340 * R, 209, red, 13);
  line(30 + 340 * R, 209, 370, 209, green, 13);
  label('Reflected ' + (100 * R).toFixed(1) + '%', 105, 230, red);
  label('Transmitted ' + (100 * T).toFixed(1) + '%', 292, 230, green);
  return 'V₀/E = ' + f(r) + '  ·  Density × speed = ' + T.toFixed(3) + '  ·  R + T = 1';
}

function counting(N) {
  title('One oscillator shell · N = ' + N);
  label('Cartesian triples', 100, 46, blue);
  label('Angular multiplets', 296, 46, green);
  line(194, 35, 194, 222);
  const spacing = 17;
  for (let z = 0; z <= N; z++)
    for (let x = 0; x <= N - z; x++) {
      dot(100 + (x - (N - z) / 2) * spacing, 137 + (z - N / 2) * spacing, z % 2 ? purple : blue, 5);
    }
  const levels = multiplets(N);
  for (const [i, l] of levels.entries()) {
    const y = 137 + 32 * (i - (levels.length - 1) / 2);
    label('ℓ=' + l, 219, y);
    for (let m = -l; m <= l; m++) dot(312 + 9 * m, y, green, 3.6);
  }
  return (
    ((N + 1) * (N + 2)) / 2 +
    ' states  ·  ' +
    levels.map((l) => 2 * l + 1).join(' + ') +
    ' magnetic substates'
  );
}

function ions(Z) {
  title('One-electron ions · 1s radial probability');
  const X = (x) => 30 + 85 * x,
    Y = (p) => 189 - 47 * p;
  line(30, 189, 370, 189);
  for (const n of [0, 1, 2, 3, 4]) label(n, X(n), 204);
  for (const [z, c] of [
    [1, gray],
    [Z, blue],
  ])
    curve(30, 340, (q) => Y(ionDensity(z, 4 * q)), c, c === gray);
  const x = X(1 / Z),
    y = Y(ionDensity(Z, 1 / Z));
  line(x, y, x, 189, purple, 1, [4, 3]);
  dot(x, y, purple, 5);
  label('Hydrogen · dashed', 282, 56, gray);
  label('Nuclear charge +' + Z + 'e', 282, 82, blue);
  label('Radius (Bohr radii)', 200, 227);
  return 'Peak ' + (52.9 / Z).toFixed(1) + ' pm  ·  Ionization energy ' + ionEnergy(Z).toFixed(1) + ' eV';
}

function silver(x) {
  const g = option('gradient'),
    v = option('speed');
  const d = (q) => deflection(q, g, v);
  title('Silver beam · vertical scale enlarged');
  label('Magnet', 113, 46);
  label('Free drift', 282, 46);
  for (const y of [68, 190]) line(25, y, 195, y, gray, 8);
  line(25, 129, 365, 129, light, 1, [4, 3]);
  line(365, 58, 365, 200, gray, 3);
  for (const sign of [-1, 1]) {
    const c = sign === 1 ? blue : red;
    const Y = (q) => 129 - sign * 36 * d(q);
    curve(25, 340, Y, c);
    dot(25 + 340 * x, Y(x), c, 5);
  }
  label('0 m', 25, 218);
  label('0.50 m', 195, 218);
  label('1 m', 365, 218);
  return 'x = ' + f(x) + ' m  ·  Beam separation ' + f(2 * d(x)) + ' mm';
}

function slater(Z) {
  const { same, effective } = screening(Z);
  title(['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'][Z - 11] + ' · screening of one valence electron');
  for (const [i, n, name, value, c] of [
    [0, 2, '1s', 2, blue],
    [1, 8, '2s, 2p', 6.8, green],
    [2, Z - 11, '3s, 3p', same, purple],
  ]) {
    const y = 66 + 43 * i;
    label(name, 49, y, c);
    for (let j = 0; j < n; j++) dot(102 + 21 * j, y, c, 7);
    if (i === 2) {
      dot(102 + 21 * n, y, red, 8);
      dot(102 + 21 * n, y, 'white', 5);
    }
    label(n + ' × ' + f([1, 0.85, 0.35][i]), 306, y);
    label(f(value), 374, y, c);
  }
  label('Open circle · selected electron', 200, 190, red);
  label('Screening S = ' + f(Z - effective), 200, 219);
  return 'Z = ' + Z + '  ·  Effective charge = ' + f(effective) + ' e';
}

mount({ electronWave, dispersion, well, flux, counting, ions, silver, slater });
