import { COLORS } from './animlib.js';

const { light } = COLORS;
const ink = '#183d58';
const tau = 2 * Math.PI;
export function setContext(context) {
  ctx = context;
}
let ctx;

export function line(x, y, u, v, color = light, width = 1, dash = []) {
  ctx.beginPath();
  ctx.setLineDash(dash);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.moveTo(x, y);
  ctx.lineTo(u, v);
  ctx.stroke();
  ctx.setLineDash([]);
}

export function arrow(x, y, u, v, color) {
  const angle = Math.atan2(v - y, u - x);
  line(x, y, u, v, color, 2);
  for (const offset of [-0.5, 0.5]) {
    line(u, v, u - 6 * Math.cos(angle + offset), v - 6 * Math.sin(angle + offset), color, 2);
  }
}

export function label(value, x, y, color = ink, size = 14, weight = 500) {
  ctx.fillStyle = color;
  ctx.font = weight + ' ' + size + 'px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

export function dot(x, y, color, r = 4) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, tau);
  ctx.fill();
}

export function curve(x, width, fn, color, dashed = false) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.setLineDash(dashed ? [5, 4] : []);
  ctx.beginPath();
  for (let i = 0; i <= width; i++) ctx.lineTo(x + i, fn(i / width));
  ctx.stroke();
  ctx.setLineDash([]);
}
