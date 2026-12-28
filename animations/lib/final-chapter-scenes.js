import { TYPE } from './style.js';
import { COLORS } from './animlib.js';
import { line, arrow, dot, label, curve } from './visual-drawing.js';
import {
  molecular,
  ionize,
  stretch,
  radius,
  lifetimes,
  survivors, recoilDisplacement,
  alphaEnergy,
  missing,
  muon,
  hadrons,
  numbers,
  totals,
} from './final-chapter-models.js';

const { blue, red, green, gray, purple, light } = COLORS;
const title = (s) => label(s, 200, 15, COLORS.ink, TYPE.title, 650);
const option = () => Number(document.querySelector('select').value);
const f = (x) => x.toFixed(2);
const pct = (x) => (100 * x).toFixed(1) + '%';

function orbitalCut(d) {
  title('Electron density along the bond axis');
  for (const [y, sign, c, name] of [
    [111, 1, blue, 'Bonding'],
    [208, -1, red, 'Antibonding'],
  ]) {
    label(name, 68, y - 69, c);
    line(20, y, 380, y);
    for (const s of [-1, 1]) line(200 + s * d * 22.5, y - 56, 200 + s * d * 22.5, y, gray, 1, [3, 3]);
    curve(20, 360, (q) => y - 43 * molecular(8 * q - 4, d, sign), c);
    dot(200, y - 43 * molecular(0, d, sign), c, 4);
  }
  label('Midpoint', 200, 225);
  return 'Spacing ' + f(d) + ' a₀  ·  Midpoint densities ' + molecular(0, d, 1).toFixed(3) + ' and 0';
}

function bondOrder(progress) {
  const removed = Number(progress >= 0.5);
  title('Removing one valence electron');
  for (const oxygen of [false, true]) {
    const x = oxygen ? 298 : 102;
    const { bonding, anti, order } = ionize(oxygen, removed);
    label((oxygen ? 'O₂' : 'N₂') + (removed ? '⁺' : ''), x, 46, purple, 19, 650);
    for (const [n, y, c, s] of [
      [bonding, 92, blue, 'Bonding'],
      [anti, 149, red, 'Antibonding'],
    ]) {
      label(s + ' · ' + n, x, y - 19, c);
      for (let j = 0; j < 8; j++) dot(x + (j - 3.5) * 19, y + 3, j < n ? c : light, 7);
    }
    if (removed && progress < 1) {
      const dx = (progress - 0.5) * 100;
      dot(
        x + (oxygen ? -9.5 : 66.5) + dx * (oxygen ? -1 : 1),
        (oxygen ? 152 : 95) - 1.6 * dx,
        oxygen ? red : blue,
        6,
      );
    }
    label('Bond order ' + order, x, 197, green, TYPE.title, 650);
  }
  return removed
    ? 'N₂⁺ loses bonding density  ·  O₂⁺ loses antibonding density'
    : 'Neutral molecules · valence electrons only';
}

function isotope(t) {
  title('Vibration about a fixed center of mass');
  const m = option();
  for (const [y, mass, c] of [
    [87, 1, blue],
    [184, m, purple],
  ]) {
    const { left, right, ratio } = stretch(t, mass);
    label(['', 'H–H', 'H–D', 'H–T'][mass] + '   ·   relative frequency ' + ratio.toFixed(3), 200, y - 40, c);
    line(200, y - 24, 200, y + 24, gray, 1, [4, 3]);
    line(200 + left, y, 200 + right, y, c, 3);
    dot(200 + left, y, c, 13);
    dot(200 + right, y, c, 13 * Math.cbrt(mass));
    label('H', 200 + left, y, 'white');
    label(['', 'H', 'D', 'T'][mass], 200 + right, y, 'white');
  }
  return f(t) + ' H₂ periods  ·  Lower pair completes ' + f(t * stretch(t, m).ratio) + ' cycles';
}

function size(A, ctx) {
  title('Nuclear radius and mass number');
  for (const [x, n, c] of [
    [98, 12, gray],
    [299, A, blue],
  ]) {
    const R = radius(n);
    label('A = ' + n, x, 44, c);
    ctx.beginPath();
    ctx.arc(x, 131, 9.5 * R, 0, 2 * Math.PI);
    ctx.fillStyle = n === 12 ? '#e2e8ef' : '#d8ebf9';
    ctx.fill();
    ctx.strokeStyle = c;
    ctx.lineWidth = 2;
    ctx.stroke();
    arrow(x, 131, x + 9.5 * R, 131, c);
    dot(x, 131, c, 3);
    label('R = ' + f(R) + ' fm', x, 220, c);
  }
  return 'Radius ratio ' + f(Math.cbrt(A / 12)) + '  ·  Volume ratio ' + f(A / 12);
}

const samples = [1, 2, 3].map(lifetimes);
function survival(t) {
  const times = samples[option()];
  const count = (x) => times.filter((a) => a > x).length;
  title('Decay of 100 independent nuclei');
  for (const [i, a] of times.entries())
    dot(20 + 15 * (i % 10), 57 + 15 * Math.floor(i / 10), a > t ? blue : light, 5.7);
  label('Survivors · ' + count(t), 88, 216, blue);
  const X = (q) => 201 + 36 * q,
    Y = (n) => 191 - 1.35 * n;
  for (const n of [0, 50, 100]) {
    line(201, Y(n), 381, Y(n));
    label(n, 183, Y(n), gray, 12);
  }
  curve(201, 180, (q) => Y(survivors(100, 5 * q)), green, true);
  let x = 0,
    n = 100;
  for (const a of [...times].sort((a, b) => a - b)) {
    if (a > t) break;
    line(X(x), Y(n), X(a), Y(n), blue, 2);
    line(X(a), Y(n), X(a), Y(n - 1), blue, 2);
    x = a;
    n--;
  }
  line(X(x), Y(n), X(t), Y(n), blue, 2);
  dot(X(t), Y(n), blue);
  label('Mean · dashed', 299, 39, green);
  for (let i = 0; i <= 5; i++) label(i, X(i), 205);
  label('Half-lives', 291, 227);
  return f(t) + ' half-lives  ·  Observed ' + n + '  ·  Expected ' + survivors(100, t).toFixed(1);
}

function daughter(t) {
  title('Uranium-238 decay at rest');
  const x = 105 + recoilDisplacement(220 * t),
    y = 105 + 220 * t;
  label('Thorium-234', 89, 47, blue);
  label('Alpha particle', 302, 47, red);
  line(105, 62, 105, 134, gray, 1, [3, 3]);
  dot(x, 97, blue, 19);
  dot(y, 97, red, 7);
  arrow(x, 130, x - 61, 130, blue);
  arrow(y, 130, y + 61, 130, red);
  label('−p', 72, 150, blue);
  label('+p', y + 30, 150, red);
  line(24, 186, 24 + (352 * 4) / 238, 186, blue, 15);
  line(24 + (352 * 4) / 238, 186, 376, 186, red, 15);
  label((4.27 - alphaEnergy).toFixed(3) + ' MeV', 69, 216, blue);
  label(alphaEnergy.toFixed(3) + ' MeV', 296, 216, red);
  return 'Equal momentum magnitudes  ·  Alpha takes ' + pct(alphaEnergy / 4.27) + ' of Q';
}

function balanceMomentum(x) {
  const y = option(),
    p = missing(x, y);
  title('Transverse momentum · GeV/c');
  const X = (v) => 200 + 9 * v,
    Y = (v) => 127 - 9 * v;
  arrow(30, 127, 370, 127, gray);
  arrow(200, 218, 200, 35, gray);
  label('x', 382, 127);
  label('y', 214, 37);
  for (const [u, v, c] of [
    [x, y, blue],
    [p.x, p.y, red],
  ]) {
    line(X(u), 127, X(u), Y(v), c, 1, [4, 3]);
    line(200, Y(v), X(u), Y(v), c, 1, [4, 3]);
    arrow(200, 127, X(u), Y(v), c);
  }
  label('Visible', 64, 36, blue);
  label('Missing', 328, 36, red);
  label('Visible sum (' + x.toFixed(1) + ', ' + y.toFixed(1) + ')', 103, 229, blue);
  label('Missing (' + p.x.toFixed(1) + ', ' + p.y.toFixed(1) + ')', 298, 229, red);
  return 'Missing magnitude ' + p.magnitude.toFixed(1) + ' GeV/c  ·  Net transverse momentum 0';
}

function flight(distance) {
  const { lab, undilated } = muon(option());
  title('Surviving fraction of a muon beam');
  const Y = (q) => 191 - 135 * q;
  for (const n of [0, 0.5, 1]) {
    line(43, Y(n), 379, Y(n));
    label(n, 24, Y(n));
  }
  const x = 43 + 42 * distance;
  line(x, 47, x, 191, gray, 1, [4, 3]);
  for (const [L, c] of [
    [lab, blue],
    [undilated, red],
  ]) {
    curve(43, 336, (q) => Y(Math.exp((-8 * q) / L)), c, c === red);
    dot(x, Y(Math.exp(-distance / L)), c);
  }
  label('With dilation', 299, 48, blue);
  label('Without · dashed', 299, 71, red);
  for (let i = 0; i <= 8; i += 2) label(i, 43 + 42 * i, 205);
  label('Distance (km)', 210, 229);
  return (
    f(distance) + ' km  ·  Survive ' + pct(Math.exp(-distance / lab)) + '  ·  Mean length ' + f(lab) + ' km'
  );
}

function quarkSum(i) {
  const [name, ...quarks] = hadrons[i];
  title(name + ' · constituent quantum numbers');
  for (const [j, s] of ['Quark', 'Q/e', 'B', 'S'].entries()) label(s, 56 + j * 95, 49, gray);
  const row = (y, who, values, c) => {
    label(who, 56, y, c, TYPE.title, 650);
    values.forEach((n, j) => label(n % 3 && j < 2 ? n + '/3' : j === 2 ? n : n / 3, 151 + j * 95, y, c, 16));
  };
  quarks.forEach((q, j) =>
    row(82 + 32 * j, q.replace('-', 'anti-'), numbers(q), q.startsWith('-') ? red : blue),
  );
  line(19, 174, 381, 174);
  row(201, 'Sum', totals(quarks), green);
  return (
    name + '  ·  ' + (quarks.length === 2 ? 'Meson' : quarks[0].startsWith('-') ? 'Antibaryon' : 'Baryon')
  );
}

export const finalChapters = {
  orbitalCut,
  bondOrder,
  isotope,
  size,
  survival,
  daughter,
  balanceMomentum,
  flight,
  quarkSum,
};
