import { COLORS, startLoop } from './animlib.js';
import { shift, endpoints, energy, speed, bounce, exposure, phases } from './visual-models.js';

const { blue, red, green, purple, light, gray } = COLORS;
const ink = '#183d58';
const tau = 2 * Math.PI;
const canvas = document.querySelector('canvas');
const controls = document.querySelector('.anim-controls');
const slider = document.querySelector('input');
const output = document.querySelector('output');
const mode = document.querySelector('select');
let ctx;

function line(x, y, u, v, color = light, width = 1, dash = []) {
  ctx.beginPath();
  ctx.setLineDash(dash);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.moveTo(x, y);
  ctx.lineTo(u, v);
  ctx.stroke();
  ctx.setLineDash([]);
}

function arrow(x, y, u, v, color) {
  const angle = Math.atan2(v - y, u - x);
  line(x, y, u, v, color, 2);
  for (const offset of [-0.5, 0.5]) {
    line(u, v, u - 6 * Math.cos(angle + offset), v - 6 * Math.sin(angle + offset), color, 2);
  }
}

function label(value, x, y, color = ink, size = 14, weight = 500) {
  ctx.fillStyle = color;
  ctx.font = weight + ' ' + size + 'px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

function dot(x, y, color, r = 4) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, tau);
  ctx.fill();
}

function curve(x, width, fn, color, dashed = false) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.setLineDash(dashed ? [5, 4] : []);
  ctx.beginPath();
  for (let i = 0; i <= width; i++) ctx.lineTo(x + i, fn(i / width));
  ctx.stroke();
  ctx.setLineDash([]);
}

function rotation(degrees) {
  const d = shift(degrees);
  label('Stationary-ether prediction', 200, 14, ink, 16, 650);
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
  label('Initial', 208, 42, gray);
  label('Predicted', 320, 42, purple);
  line(161, 42, 181, 42, gray, 2, [4, 3]);
  line(262, 42, 280, 42, purple, 2);
  curve(161, 220, q => 132 - 49*Math.cos(tau*2*q), gray, true);
  curve(161, 220, q => 132 - 49*Math.cos(tau*(2*q - d)), purple);
  line(x(1), 70, x(1+d), 70, green, 3);
  for (const q of [1, 1+d]) dot(x(q), 70, green, 3);
  return 'Peak at ' + (1+d).toFixed(3) + '  ·  Shift ' + d.toFixed(3) + ' fringe';
}

function rod(ct) {
  const [left, right] = endpoints(ct);
  const x = v => 42 + v*48;
  const y = v => 196 - v*38;
  label('Simultaneous endpoints in S′', 209, 14, ink, 16, 650);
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
    label(prime ? 'Frame S′' : 'Frame S', cx, 15, ink, 16, 650);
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

function work(n) {
  const x = p => 47 + 110*p;
  const y = u => 193 - 150*u;
  label('Work from equal momentum steps', 210, 14, ink, 16, 650);
  for (const u of [0, .5, 1]) {
    line(47, y(u), 377, y(u), gray, 1, [4, 4]);
    label(u, 29, y(u));
  }
  label('u/c', 25, 18);
  for (let i = 0; i <= 9; i++) {
    line(x(i/3), 43, x(i/3), 193);
    if (i%3 === 0 || i === 4) label(i === 4 ? '4/3' : i/3, x(i/3), 206);
    if (i >= n) continue;
    ctx.fillStyle = i === n-1 ? '#f4c583' : '#c3e2f5';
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

function coherence(n) {
  const fixed = mode.value === 'fixed';
  const data = exposure(n, fixed);
  label('Wave trains · relative phase', 200, 14, ink, 16, 650);
  for (let k = 0; k < 6; k++) {
    const x = 20 + k*60;
    const index = (n-1+k) % 64;
    const phase = fixed ? 0 : phases[index];
    if (!k) {
      ctx.fillStyle = '#e3f1fb';
      ctx.fillRect(x, 29, 60, 61);
    }
    line(x, 29, x, 90);
    curve(x, 60, q => 44 - 12*Math.sin(2*tau*q), blue);
    curve(x, 60, q => 75 - 12*Math.sin(2*tau*q + phase), red);
  }
  for (const [y, title, fn] of [[119, 'Current pattern · shaded interval', data.current],
    [188, 'Detector average · ' + n + (n === 1 ? ' interval' : ' intervals'), data.average]]) {
    label(title, 200, y-15);
    const strip = ctx.createLinearGradient(20, 0, 380, 0);
    for (let i = 0; i <= 360; i++) {
      const intensity = fn(i*tau/60);
      strip.addColorStop(i/360, 'rgb(' + [255, 116, 69].map(v => Math.round(v*intensity)).join(',') + ')');
    }
    ctx.fillStyle = strip;
    ctx.fillRect(20, y, 360, 39);
  }
  return 'Average fringe contrast: ' + (100*data.contrast).toFixed(1) + '%';
}

function pairing(progress) {
  line(200, 6, 200, 232);
  for (const m of [1, 2]) {
    const x = m === 1 ? 20 : 220;
    const h = 96/(2*m);
    const pair = Math.min(m-1, Math.floor(progress*m));
    const y = 85 + h*(pair + progress*m);
    label(m === 1 ? '(a) First minimum' : '(b) Second minimum', x+80, 15, ink, 15, 650);
    label(m === 1 ? 'a sin θ = λ' : 'a sin θ = 2λ', x+80, 35);
    for (let j = 0; j < 2*m; j++) {
      ctx.fillStyle = Math.floor(j/2) === pair ? '#d6eaf7' : '#f0f3f5';
      ctx.fillRect(x, 85 + j*h, 25, h-1);
      label(j+1, x+12, 85 + (j+.5)*h, gray, 13);
    }
    // a = 4λ. Project the lower point onto the upper ray's wavefront.
    const s = m/4, c = Math.sqrt(1-s*s);
    const distance = h*s;
    const u = x+25;
    for (const [i, color] of [blue, red].entries()) {
      const v = y+i*h;
      arrow(u, v, u+78*c, v-78*s, color);
      dot(u, v, color);
    }
    line(u, y, u+distance*c, y+h-distance*s, gray, 1, [3, 2]);
    line(u, y+h, u+distance*c, y+h-distance*s, purple, 4);
    label('Pair spacing a/' + 2*m, x+80, 194);
    arrow(x+75, 213, x+37, 213, blue);
    arrow(x+75, 213, x+113, 213, red);
    label('Σ = 0', x+142, 213, green);
  }
  return 'Extra path (purple) = λ/2  ·  Opposite fields cancel';
}

function multiplier(stage) {
  const points = [[4, 108], [46, 108], [115, 57], [184, 157], [253, 57], [322, 157]];
  label('Increasing electrode potential →', 200, 14, ink, 16, 650);
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i], [a, b] = points[i-1];
    const fraction = Math.min(1, Math.max(0, stage-i+1));
    const color = i === 1 ? purple : blue;
    line(a, b, x, y, light, 1.5, [3, 3]);
    line(x-13, y, x+13, y, gray, 5);
    label(['', 'Cathode', 'D₁', 'D₂', 'D₃', 'Anode'][i], x, y+(i%2 ? 20 : -17));
    if (stage >= i-1) {
      line(a, b, a+(x-a)*fraction, b+(y-b)*fraction, color, 2);
      if (i === 1) label('hf', 21, 90, purple);
      else label(4**(i-2) + ' e⁻', (x+a)/2, i === 2 ? 57 : 143, color, 13, 600);
    }
    if (stage >= i-1 && stage < i) {
      const count = i < 3 ? 1 : 4;
      for (let j = 0; j < count; j++) {
        dot(a+(x-a)*fraction + (j-(count-1)/2)*7*Math.sin(Math.PI*fraction),
          b+(y-b)*fraction, color, 3);
      }
    }
  }
  line(336, 157, 391, 157, light);
  curve(336, 55, q => 157 - (stage >= 5 && q <= stage-5 ? 76*Math.exp(-100*(q-.5)**2) : 0), green);
  label('Pulse', 365, 63, green);
  label('Gain per dynode ×4', 200, 208, ink, 16, 600);
  return stage < 1 ? 'Incident photon' : stage >= 5 ? 'Anode collects 64 electrons' :
    'Dynodes passed: ' + (Math.floor(stage)-1) + '  ·  ' + 4**(Math.floor(stage)-1) + ' e⁻';
}

const render = { rotation, rod, collision, work, coherence, pairing, multiplier }[document.body.dataset.scene];
const min = Number(slider.min), max = Number(slider.max);
const duration = Number(slider.dataset.duration);
let start = slider.valueAsNumber;
let origin = 0;
let lastTime = 0;
let previous;
const loop = startLoop({
  canvas, controls, paused: true,
  draw(context, time, width, height) {
    ctx = context;
    lastTime = time;
    if (loop.isPlaying()) {
      slider.value = start + (time-origin)*(max-min)/duration;
      if (slider.valueAsNumber >= max) loop.setPlaying(false);
    }
    const scale = Math.min(width/400, height/240);
    ctx.save();
    ctx.translate((width-400*scale)/2, (height-240*scale)/2);
    ctx.scale(scale, scale);
    const status = render(slider.valueAsNumber);
    ctx.restore();
    // Announce individual measurements when stepping, not every playback frame.
    const live = loop.isPlaying() ? 'off' : 'polite';
    if (output.getAttribute('aria-live') !== live) output.setAttribute('aria-live', live);
    if (status !== previous) output.textContent = previous = status;
  }
});

function seek(value) {
  loop.setPlaying(false);
  slider.value = value;
  loop.requestDraw();
}

slider.addEventListener('input', () => seek(slider.valueAsNumber));
mode?.addEventListener('change', () => seek(slider.valueAsNumber));
for (const button of controls.querySelectorAll('[data-value]')) {
  button.onclick = () => seek(button.dataset.value === 'next' ? slider.valueAsNumber+1 : button.dataset.value);
}
controls.querySelector('.anim-toggle').addEventListener('click', () => {
  if (loop.isPlaying()) {
    start = slider.valueAsNumber === max ? min : slider.valueAsNumber;
    origin = lastTime;
  }
});

if (render === rod) {
  canvas.style.touchAction = 'none';
  canvas.style.cursor = 'ns-resize';
  function drag(event) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width/400, rect.height/240);
    const y = (event.clientY-rect.top-rect.height/2)/scale + 120;
    seek((196-y)/38);
  }
  canvas.onpointerdown = event => {
    canvas.setPointerCapture(event.pointerId);
    drag(event);
  };
  canvas.onpointermove = event => {
    if (canvas.hasPointerCapture(event.pointerId)) drag(event);
  };
}
