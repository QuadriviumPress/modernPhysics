import { mount } from '../core/explore.js';
import { TYPE } from '../style.js';
import { COLORS } from '../core/animlib.js';
import { line, arrow, dot, label, curve } from '../core/drawing.js';
import { wavelengthPM, pair } from '../models/frames-and-photons.js';

const { blue, red, green, purple, light, gray } = COLORS;
const tau = 2 * Math.PI;
const choice = (id) => Number(document.getElementById(id).value);
const title = (text, x = 200) => label(text, x, 15, COLORS.ink, TYPE.title, 650);
const fmt = (n) => n.toFixed(2);

function braking(t) {
  const V = choice('voltage'),
    f = choice('loss');
  const E = V * f,
    cut = wavelengthPM(V);
  title('One electron in an X-ray tube');
  dot(166, 97, purple, 12);
  label('+', 166, 96, 'white', 16, 700);
  label('Nucleus', 166, 120, purple);
  const before = Math.min(1, 2 * t),
    after = Math.max(0, 2 * t - 1);
  line(24, 62, 157, 62, light, 2);
  const dx = 116 * Math.sqrt(1 - f);
  line(157, 62, 157 + dx, 62 + 0.54 * dx, light, 2);
  dot(24 + 133 * before + dx * after, 62 + 0.54 * dx * after, blue, 6);
  label('e⁻ · ' + (t < 0.5 ? V : V - E) + ' keV', 73, 39, blue);
  if (after > 0) {
    const x = 157 + 176 * after;
    curve(x - 14, 28, (q) => 52 - 16 * after + 5 * Math.sin(2 * tau * q), red);
  }
  label('γ · ' + E + ' keV', 337, 77, red);
  // Kramers continuum: energy per wavelength ∝ (λ/λmin − 1)/λ⁴.
  const Y = (r) => 206 - (65 * Math.max(0, r - 1)) / r ** 4 / (27 / 256);
  const X = (r) => 26 + 83 * r;
  line(26, 206, 383, 206);
  curve(26, 357, (q) => Y(Math.max(1, (q * 357) / 83)), green);
  line(X(1), 137, X(1), 206, gray, 1, [3, 3]);
  dot(X(1 / f), Y(1 / f), red, 5);
  label('Cutoff', X(1), 224);
  label('Wavelength →', 292, 224);
  label('Continuum', 318, 151, green);
  return (
    (t < 0.5 ? 'Before' : 'Emitted') +
    '  ·  λ = ' +
    fmt(wavelengthPM(E)) +
    ' pm  ·  λ min = ' +
    fmt(cut) +
    ' pm'
  );
}

function recoil(E) {
  const nucleus = choice('nucleus');
  const { p, q, recoil } = pair(E, nucleus);
  title('Momentum balance · MeV/c');
  const X = (v) => 24 + (348 * v) / E;
  label('Incoming photon  ' + fmt(E), 200, 46, blue);
  arrow(24, 67, 372, 67, blue);
  label('Electron + positron  ' + p.toFixed(3), 200, 99, green);
  arrow(24, 120, X(p / 2), 120, green);
  arrow(X(p / 2), 120, X(p), 120, green);
  line(372, 69, 372, 145, gray, 1, [3, 3]);
  if (nucleus) arrow(X(p), 120, 372, 120, purple);
  else line(X(p), 120, 372, 120, red, 2, [3, 3]);
  label(
    (nucleus ? 'Nuclear recoil' : 'Missing momentum') + '  ' + q.toFixed(3),
    200,
    151,
    nucleus ? purple : red,
    16,
    650,
  );
  label('Rest 1.022 MeV  +  kinetic  +  recoil', 200, 188);
  label(
    (E - 1.022 - recoil).toFixed(6) + ' MeV kinetic  ·  ' + (recoil * 1e6).toFixed(3) + ' eV recoil',
    200,
    215,
  );
  return fmt(E) + ' MeV photon  ·  ' + (nucleus ? 'Both totals conserved' : 'Impossible in vacuum');
}

mount({ braking, recoil });
