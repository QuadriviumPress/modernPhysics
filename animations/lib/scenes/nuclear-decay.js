import { mount } from '../core/explore.js';
import { TYPE } from '../style.js';
import { COLORS } from '../core/animlib.js';
import { line, arrow, dot, label, curve } from '../core/drawing.js';
import { radius, lifetimes, survivors, recoilDisplacement, alphaEnergy } from '../models/molecules-nuclei-particles.js';

const { blue, red, green, gray, light } = COLORS;
const title = (s) => label(s, 200, 15, COLORS.ink, TYPE.title, 650);
const option = () => Number(document.querySelector('select').value);
const f = (x) => x.toFixed(2);
const pct = (x) => (100 * x).toFixed(1) + '%';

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

mount({ size, survival, daughter });
