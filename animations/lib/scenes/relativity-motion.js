import { mount } from '../core/explore.js';
import { TYPE, DASH } from '../style.js';
import { line, arrow, dot, label, curve } from '../core/drawing.js';
import { COLORS } from '../core/animlib.js';
import { shift, endpoints, energy, speed, bounce } from '../models/motion-and-coherence.js';

const { blue, red, green, purple, light, gray } = COLORS;
const ink = COLORS.ink;
const tau = 2 * Math.PI;

function rotation(degrees) {
  const d = shift(degrees);
  label('Stationary-ether prediction', 200, 14, ink, TYPE.title, 650);
  arrow(17, 49, 135, 49, gray);
  label('Ether wind', 76, 36);
  for (const [offset, color, name] of [[0, blue, 'A'], [-90, red, 'B']]) {
    const a = (degrees + offset) * tau / 360;
    const x = Math.cos(a), y = Math.sin(a);
    line(74, 139, 74 + 49*x, 139 + 49*y, color, 3);
    line(74 + 49*x - 9*y, 139 + 49*y + 9*x, 74 + 49*x + 9*y, 139 + 49*y - 9*x, color, 4);
    label(name, 74 + 65*x, 139 + 65*y, color);
  }
  dot(74, 139, ink);
  label(degrees + '°', 74, 225);
  const x = q => 161 + 110*q;
  for (const q of [0, 1, 2]) {
    line(x(q), 65, x(q), 186);
    label(q, x(q), 199);
  }
  label('Position (fringes)', 271, 225);
  label('Initial', 208, 42, blue);
  label('Predicted', 320, 42, red);
  line(161, 42, 181, 42, blue, 2);
  line(262, 42, 280, 42, red, 2, DASH.dashed);
  curve(161, 220, q => 132 - 49*Math.cos(tau*2*q), blue);
  curve(161, 220, q => 132 - 49*Math.cos(tau*(2*q - d)), red, true);
  line(x(1), 70, x(1+d), 70, green, 3);
  for (const q of [1, 1+d]) dot(x(q), 70, green, 3);
  return 'Peak at ' + (1+d).toFixed(3) + '  ·  Shift ' + d.toFixed(3) + ' fringe';
}

function rod(ct) {
  const [left, right] = endpoints(ct);
  const x = v => 42 + v*48;
  const y = v => 196 - v*38;
  label('Simultaneous endpoints in S′', 209, 14, ink, TYPE.title, 650);
  for (let i = 0; i <= 7; i++) {
    line(x(i), 44, x(i), 196);
    label(i, x(i), 209);
  }
  for (let i = 0; i <= 4; i++) {
    line(42, y(i), 378, y(i));
    label(i, 29, y(i));
  }
  label('ct′ (m)', 29, 24, gray, 13);
  label('Position x′ (m)', 210, 230);
  for (const [i, color] of [blue, red].entries()) {
    line(x(endpoints(0)[i]), y(0), x(endpoints(4)[i]), y(4), color, 2.5);
  }
  line(42, y(ct), 378, y(ct), green, 1, [4, 3]);
  line(x(left), y(ct), x(right), y(ct), green, 3);
  dot(x(left), y(ct), blue, 6);
  dot(x(right), y(ct), red, 6);
  const ty = y(ct) + (ct > 3.4 ? 17 : -16);
  label('4.00 m', x(left+2), ty, green, 15, 650);
  return 'ct′ = ' + ct.toFixed(2) + ' m  ·  ' + right.toFixed(2) + ' − ' + left.toFixed(2) + ' = 4.00 m';
}

function collision(t) {
  line(200, 8, 200, 229);
  for (const prime of [false, true]) {
    const cx = prime ? 300 : 100;
    label(prime ? 'Frame S′' : 'Frame S', cx, 15, ink, TYPE.title, 650);
    label((prime ? 't′' : 't') + ' = ' + t.toFixed(2) + ' ns', cx, 37);
    for (const a of [true, false]) {
      const color = a ? blue : red;
      const state = bounce(prime, a, t);
      const x = cx + state.x * 83, y = 119 - state.y * 83;
      for (const s of [-1, 1]) {
        const end = bounce(prime, a, s);
        line(cx, 119, cx + 83*end.x, 119 - 83*end.y, light, 2, [4, 3]);
      }
      if (t !== 0) {
        const u = x + state.vx*54, v = y - state.vy*54;
        if (state.vx) {
          arrow(x, y, u, y, color);
          line(x, y, u, v, color, 1, [3, 2]);
        }
        arrow(u, y, u, v, color);
        dot(x, y, color, 5);
      }
      else dot(cx, 119, purple, 7);
      const vy = state.vy > 0 ? '+' : '';
      label((a ? 'A' : 'B') + '  ·  ' + (t ? 'vᵧ = ' + vy + state.vy.toFixed(2) + 'c' : 'contact'),
        cx, a ? 201 : 224, color, 15, 600);
    }
  }
  return t === 0 ? 'Shared collision event' : (t < 0 ? 'Before' : 'After') + ' impact  ·  horizontal speeds unchanged';
}

function work(n, ctx) {
  const x = p => 47 + 110*p;
  const y = u => 193 - 150*u;
  label('Work from equal momentum steps', 210, 14, ink, TYPE.title, 650);
  for (const u of [0, .5, 1]) {
    line(47, y(u), 377, y(u), gray, 1, [4, 4]);
    label(u, 29, y(u));
  }
  label('u/c', 25, 18);
  for (let i = 0; i <= 9; i++) {
    line(x(i/3), 43, x(i/3), 193);
    if (i%3 === 0 || i === 4) label(i === 4 ? '4/3' : i/3, x(i/3), 206);
    if (i >= n) continue;
    ctx.fillStyle = i === n-1 ? '#f4c583' : COLORS.work;
    ctx.beginPath();
    ctx.moveTo(x(i/3), 193);
    for (let j = 0; j <= 36; j++) {
      const p = (i+j/36)/3;
      ctx.lineTo(x(p), y(speed(p)));
    }
    ctx.lineTo(x((i+1)/3), 193);
    ctx.fill();
    line(x(i/3), y(speed(i/3)), x(i/3), 193, '#ffffff');
  }
  curve(47, 330, q => y(speed(3*q)), blue);
  dot(x(n/3), y(speed(n/3)), red);
  label('Momentum p/(mc)', 210, 229);
  label('Last strip: ' + (n ? (energy(n/3)-energy((n-1)/3)).toFixed(3) : '0') + ' mc²', 240, 166);
  return 'p/(mc) = ' + n + '/3  ·  u/c = ' + speed(n/3).toFixed(3) + '  ·  K/(mc²) = ' + energy(n/3).toFixed(3);
}

mount({ rotation, rod, collision, work });
