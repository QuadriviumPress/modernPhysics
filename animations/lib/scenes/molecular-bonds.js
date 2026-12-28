import { mount } from '../core/explore.js';
import { TYPE } from '../style.js';
import { COLORS } from '../core/animlib.js';
import { line, dot, label, curve } from '../core/drawing.js';
import { molecular, ionize, stretch } from '../models/molecules-nuclei-particles.js';

const { blue, red, green, gray, purple, light } = COLORS;
const title = (s) => label(s, 200, 15, COLORS.ink, TYPE.title, 650);
const option = () => Number(document.querySelector('select').value);
const f = (x) => x.toFixed(2);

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

mount({ orbitalCut, bondOrder, isotope });
