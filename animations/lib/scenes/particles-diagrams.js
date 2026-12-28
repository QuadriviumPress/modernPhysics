import { vertices, charge, chargeTerms } from '../models/molecules-nuclei-particles.js';
import { drawArrow as arrow, COLORS } from '../core/animlib.js';
import { mount, clamp, mix, tickFont, labelFont, boldTick, boldLabel, text, line, polyline } from '../core/continuous.js';

const checks = vertices.map(([before, after], i) =>
  (i + 1) + '. ' + before.join(' + ') + ' → ' + after.join(' + ') +
  '     charge ' + chargeTerms(before) + ' = ' + chargeTerms(after));
checks.push(vertices.every(([a, b]) => charge(a) === charge(b))
  ? 'Charge is conserved at all four vertices' : 'Charge imbalance');

function wavy( ctx, x0, y0, x1, y1, color, progress ) {
  const p = clamp( progress ), dx = x1 - x0, dy = y1 - y0, length = Math.hypot( dx, dy ), nx = -dy / length, ny = dx / length; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath();
  for ( let i = 0; i <= 60 * p; i++ ) { const q = i / 60, x = x0 + dx * q + nx * 4 * Math.sin( q * 12 * Math.PI ), y = y0 + dy * q + ny * 4 * Math.sin( q * 12 * Math.PI ); if ( i === 0 ) ctx.moveTo( x, y ); else ctx.lineTo( x, y ); } ctx.stroke(); ctx.restore();
}
function feynmanScene() {
  return { speed: 0.48, draw( ctx, t, w, h ) {
    const phase = t % 10;
    // Reveal for 0.8 s, then hold for 1.2 s at each of four vertices so the
    // local conservation statement can actually be read before proceeding.
    const stage = Math.min( 4, Math.floor( phase / 2 ) );
    const progress = index => clamp( ( phase - 2 * index ) / 0.8 );
    function fermion( from, to, step, color, reverse = false ) {
      const p = progress( step );
      polyline( ctx, [ from, to ], color, 2.2, p );
      if ( p >= 0.6 ) {
        const at = fraction => from.map( ( value, i ) => mix( value, to[ i ], fraction ) );
        arrow( ctx, ...at( reverse ? 0.6 : 0.4 ), ...at( reverse ? 0.4 : 0.6 ), color, 2.2 );
      }
    }
    const mid = w / 2;
    const right = fraction => mid + mid * fraction;
    text( ctx, 'Read both diagrams upward in time', w / 2, 16, COLORS.red, boldLabel, 'center' );
    line( ctx, 22, h - 22, 22, 36, COLORS.gray, 1.5 ); arrow( ctx, 22, h - 22, 22, 34, COLORS.gray, 1.5 ); text( ctx, 'time', 28, 40, COLORS.gray, tickFont ); line( ctx, mid, 26, mid, h - 12, COLORS.light, 1 );
    const yBottom = h - 28, yV1 = h * 0.61, yV2 = h * 0.36, yTop = 38;
    const l = [ [ mid * 0.33, yBottom ], [ mid * 0.39, yV1 ], [ mid * 0.33, yTop ] ], r = [ [ mid * 0.86, yBottom ], [ mid * 0.67, yV2 ], [ mid * 0.86, yTop ] ];
    fermion( l[ 0 ], l[ 1 ], 0, COLORS.blue );
    fermion( l[ 1 ], l[ 2 ], 0, COLORS.blue );
    wavy( ctx, ...l[ 1 ], ...r[ 1 ], COLORS.orange, progress( 1 ) );
    fermion( r[ 0 ], r[ 1 ], 1, COLORS.blue );
    fermion( r[ 1 ], r[ 2 ], 1, COLORS.blue );
    text( ctx, 'e⁻', mid * 0.33 - 10, yBottom - 5, COLORS.blue, labelFont ); text( ctx, 'e⁻', mid * 0.86 + 4, yBottom - 5, COLORS.blue, labelFont ); text( ctx, 'virtual γ', mid * 0.52, h * 0.48, COLORS.orange, tickFont, 'center' ); text( ctx, 'electron scattering', mid / 2, h - 8, COLORS.gray, boldTick, 'center' );
    const bx = right( 0.14 ), vertex1 = [ right( 0.37 ), yV1 ], vertex2 = [ right( 0.68 ), yV2 ];
    fermion( [ bx, yBottom ], vertex1, 2, COLORS.green );
    fermion( vertex1, [ right( 0.24 ), yTop ], 2, COLORS.green );
    wavy( ctx, ...vertex1, ...vertex2, COLORS.orange, progress( 3 ) );
    fermion( vertex2, [ right( 0.9 ), yTop ], 3, COLORS.red );
    fermion( vertex2, [ right( 0.51 ), yTop ], 3, COLORS.purple, true );
    text( ctx, 'n', bx - 7, yBottom - 5, COLORS.green, labelFont ); text( ctx, 'p', right( 0.24 ) - 9, yTop + 10, COLORS.green, labelFont ); text( ctx, 'W⁻', right( 0.53 ), h * 0.48, COLORS.orange, tickFont ); text( ctx, 'e⁻', right( 0.9 ) + 2, yTop + 8, COLORS.red, labelFont ); text( ctx, 'ν̄ₑ', right( 0.51 ) - 12, yTop + 8, COLORS.purple, labelFont ); text( ctx, 'beta decay', mid + ( w - mid ) / 2, h - 8, COLORS.gray, boldTick, 'center' );
    text( ctx, checks[ stage ], w / 2, 32, COLORS.green, boldTick, 'center' );
  } };
}

mount({ 'feynman': feynmanScene });
