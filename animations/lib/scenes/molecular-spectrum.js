import { drawArrow as arrow, COLORS } from '../core/animlib.js';
import { mount, TAU, mix, tickFont, boldTick, boldLabel, text, line } from '../core/continuous.js';

function rovibrationalScene() {
  const lines = [ [ 'P', 1, -2 ], [ 'R', 0, 2 ], [ 'P', 2, -4 ], [ 'R', 1, 4 ], [ 'P', 3, -6 ], [ 'R', 2, 6 ], [ 'P', 4, -8 ], [ 'R', 3, 8 ], [ 'P', 5, -10 ], [ 'R', 4, 10 ] ];
  return { speed: 0.65, draw( ctx, t, w, h ) {
    const stepDuration = 1.15, shown = Math.floor( t / stepDuration ) % ( lines.length + 2 ); const p = ( t % stepDuration ) / stepDuration; const leftW = w * 0.28, levelsW = w * 0.29;
    const angle = t * 1.3, bond = 42 + 8 * Math.sin( t * 5.2 ), cx = leftW / 2, cy = h * 0.46; const dx = Math.cos( angle ) * bond / 2, dy = Math.sin( angle ) * bond / 2;
    line( ctx, cx - dx, cy - dy, cx + dx, cy + dy, COLORS.gray, 5 ); for ( const [ x, y, r, c ] of [ [ cx - dx, cy - dy, 13, COLORS.blue ], [ cx + dx, cy + dy, 17, COLORS.red ] ] ) { ctx.beginPath(); ctx.fillStyle = c; ctx.arc( x, y, r, 0, TAU ); ctx.fill(); }
    text( ctx, w < 540 ? 'rotation' : 'molecule rotates and vibrates', cx, 18, COLORS.gray, boldTick, 'center' ); text( ctx, 'bond stretch', cx, h - 14, COLORS.blue, tickFont, 'center' );
    ctx.save(); ctx.translate( leftW, 0 ); const x0 = 24, x1 = levelsW - 18; for ( let v = 0; v <= 1; v++ ) for ( let j = 0; j <= 5; j++ ) { const y = h - 30 - v * h * 0.43 - j * 8; line( ctx, x0, y, x1, y, v ? COLORS.red : COLORS.blue, 1 ); if ( j === 0 ) text( ctx, `v=${ v }`, x0, y - 5, v ? COLORS.red : COLORS.blue, boldTick ); }
    if ( shown > 0 && shown <= lines.length ) { const [ branch, j ] = lines[ shown - 1 ]; const jp = branch === 'R' ? j + 1 : j - 1; const y0 = h - 30 - j * 8, y1 = h - 30 - h * 0.43 - jp * 8; arrow( ctx, levelsW * 0.62, y0, levelsW * 0.62, mix( y0, y1, p ), branch === 'R' ? COLORS.red : COLORS.blue, 2.4 ); text( ctx, `${ branch }: J=${ j }→${ jp }`, levelsW / 2, 18, branch === 'R' ? COLORS.red : COLORS.blue, boldLabel, 'center' ); } ctx.restore();
    const plotX = leftW + levelsW, plotW = w - plotX; const origin = plotX + plotW / 2; line( ctx, plotX + 10, h - 28, w - 12, h - 28, COLORS.gray, 1.2 ); line( ctx, origin, 32, origin, h - 25, COLORS.gray, 1, [ 4, 3 ] ); text( ctx, 'P branch', origin - plotW / 4, 18, COLORS.blue, boldLabel, 'center' ); text( ctx, 'R branch', origin + plotW / 4, 18, COLORS.red, boldLabel, 'center' ); text( ctx, 'forbidden Q branch', origin, h - 8, COLORS.gray, tickFont, 'center' );
    const count = Math.min( shown, lines.length ); for ( let i = 0; i < count; i++ ) { const [ branch, j, offset ] = lines[ i ]; const population = Math.exp( -0.18 * j * ( j + 1 ) ) * ( 2 * j + 1 ); const height = 30 + 35 * Math.min( 1, population / 2.5 ); const x = origin + offset * plotW / 25; line( ctx, x, h - 28, x, h - 28 - height, branch === 'R' ? COLORS.red : COLORS.blue, i === count - 1 ? 3.5 : 2 ); }
  } };
}

mount({ 'rovibrational': rovibrationalScene });
