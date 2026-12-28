import { branches as lines, rotationalEnergy, populationWeight } from "../models/molecules-nuclei-particles.js";
import { drawArrow as arrow, COLORS } from '../core/animlib.js';
import { mount, TAU, mix, tickFont, boldTick, boldLabel, text, line } from '../core/continuous.js';

function rovibrationalScene() {
  return { speed: 0.65, draw( ctx, t, w, h ) {
    const stepDuration = 1.15, shown = Math.floor( t / stepDuration ) % ( lines.length + 2 ); const p = ( t % stepDuration ) / stepDuration; const leftW = w * 0.28, levelsW = w * 0.29;
    const angle = t * 1.3, bond = 42 + 8 * Math.sin( t * 5.2 ), cx = leftW / 2, cy = h * 0.46; const dx = Math.cos( angle ) * bond / 2, dy = Math.sin( angle ) * bond / 2;
    line( ctx, cx - dx, cy - dy, cx + dx, cy + dy, COLORS.gray, 5 ); for ( const [ x, y, r, c ] of [ [ cx - dx, cy - dy, 13, COLORS.blue ], [ cx + dx, cy + dy, 17, COLORS.red ] ] ) { ctx.beginPath(); ctx.fillStyle = c; ctx.arc( x, y, r, 0, TAU ); ctx.fill(); }
    text( ctx, w < 540 ? 'rotation' : 'molecule rotates and vibrates', cx, 18, COLORS.gray, boldTick, 'center' ); text( ctx, 'bond stretch', cx, h - 14, COLORS.blue, tickFont, 'center' );
    // Both vibrational states share the same rotational constant.
    const unit = (h - 60) / 80;
    const level = (v, j) => h - 28 - unit * (50 * v + rotationalEnergy(j));
    ctx.save();
    ctx.translate(leftW, 0);
    for (let v = 0; v <= 1; v++) {
      const color = v ? COLORS.red : COLORS.blue;
      for (let j = 0; j <= 5; j++) {
        const y = level(v, j);
        line(ctx, 27, y, levelsW - 10, y, color, 1);
      }
      text(ctx, 'v=' + v, 0, level(v, 0), color, boldTick);
    }
    if (shown > 0 && shown <= lines.length) {
      const [branch, j] = lines[shown - 1];
      const jp = branch === 'R' ? j + 1 : j - 1;
      const color = branch === 'R' ? COLORS.red : COLORS.blue;
      const x = levelsW * 0.62, y = level(0, j);
      arrow(ctx, x, y, x, mix(y, level(1, jp), Math.min(1, p * 1.5)), color, 2.4);
      text(ctx, branch + '  J=' + j + '→' + jp, levelsW / 2, 18, color, boldLabel, 'center');
    }
    ctx.restore();
    const plotX = leftW + levelsW, plotW = w - plotX; const origin = plotX + plotW / 2; line( ctx, plotX + 10, h - 28, w - 12, h - 28, COLORS.gray, 1.2 ); line( ctx, origin, 32, origin, h - 25, COLORS.gray, 1, [ 4, 3 ] ); text( ctx, 'P branch', origin - plotW / 4, 18, COLORS.blue, boldLabel, 'center' ); text( ctx, 'R branch', origin + plotW / 4, 18, COLORS.red, boldLabel, 'center' ); text( ctx, 'forbidden Q branch', origin, h - 8, COLORS.gray, tickFont, 'center' );
    const count = Math.min( shown, lines.length ); for ( let i = 0; i < count; i++ ) { const [ branch, j, offset ] = lines[ i ]; const population = populationWeight(j); const height = (h - 70) * population / 2.5; const x = origin + offset * plotW / 25; line( ctx, x, h - 28, x, h - 28 - height, branch === 'R' ? COLORS.red : COLORS.blue, i === count - 1 ? 3.5 : 2 ); }
  } };
}

mount({ 'rovibrational': rovibrationalScene });
