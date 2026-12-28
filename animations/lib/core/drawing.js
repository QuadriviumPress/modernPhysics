import { TYPE, FAMILY, WIDTH, DASH } from '../style.js';
import { COLORS, drawArrow } from '../core/animlib.js';

const { light } = COLORS;
const ink = COLORS.ink;
const tau = 2 * Math.PI;
export function setContext(context) {
  ctx = context;
}
let ctx;

export function line(x, y, u, v, color = light, width = WIDTH.guide, dash = DASH.solid) {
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
  drawArrow(ctx, x, y, u, v, color);
}

export function label(value, x, y, color = ink, size = TYPE.label, weight = 500) {
  ctx.fillStyle = color;
  ctx.font = weight + ' ' + size + 'px ' + FAMILY;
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
  ctx.lineWidth = dashed ? WIDTH.secondary : WIDTH.primary;
  ctx.setLineDash(dashed ? DASH.dashed : DASH.solid);
  ctx.beginPath();
  for (let i = 0; i <= width; i++) ctx.lineTo(x + i, fn(i / width));
  ctx.stroke();
  ctx.setLineDash([]);
}
