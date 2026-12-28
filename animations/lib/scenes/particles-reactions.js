import { mount } from '../core/explore.js';
import { TYPE } from '../style.js';
import { COLORS } from '../core/animlib.js';
import { line, arrow, dot, label, curve } from '../core/drawing.js';
import { missing, muon, hadrons, numbers, totals } from '../models/molecules-nuclei-particles.js';

const { blue, red, green, gray } = COLORS;
const title = (s) => label(s, 200, 15, COLORS.ink, TYPE.title, 650);
const option = () => Number(document.querySelector('select').value);
const f = (x) => x.toFixed(2);
const pct = (x) => (100 * x).toFixed(1) + '%';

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
  return 'Visible (' + x.toFixed(1) + ', ' + y.toFixed(1) + ') · Missing (' + p.x.toFixed(1) + ', ' + p.y.toFixed(1) + ') GeV/c · Missing magnitude ' + p.magnitude.toFixed(1) + ' GeV/c  ·  Net transverse momentum 0';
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

mount({ balanceMomentum, flight, quarkSum });
