import { mount } from '../core/explore.js';
import { TYPE } from '../style.js';
import { COLORS } from '../core/animlib.js';
import { line, dot, label, curve } from '../core/drawing.js';
import { film, slitProfile, visibility } from '../models/optics-relativity.js';

const { blue, gray, light } = COLORS;
const ink = COLORS.ink;
const tau = Math.PI * 2;
const choice = (id) => document.getElementById(id).value;
const title = (text) => label(text, 200, 14, ink, TYPE.title, 650);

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

mount({ rings, spatial, fresnel });
