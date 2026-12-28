import { electronGain } from "../models/atomic.js";
import { mount } from '../core/explore.js';
import { TYPE } from '../style.js';
import { line, dot, label, curve } from '../core/drawing.js';
import { COLORS } from '../core/animlib.js';

const { blue, green, purple, light, gray } = COLORS;
const ink = COLORS.ink;

function multiplier(stage) {
  const points = [[4, 108], [46, 108], [115, 57], [184, 157], [253, 57], [322, 157]];
  label('Increasing electrode potential →', 200, 14, ink, TYPE.title, 650);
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
  return stage < 1 ? 'Incident photon' : stage >= 5 ? 'Anode collects ' + electronGain(3, 4) + ' electrons' :
    'Dynodes passed: ' + (Math.floor(stage)-1) + '  ·  ' + electronGain(Math.floor(stage)-1, 4) + ' e⁻';
}

mount({ multiplier });
