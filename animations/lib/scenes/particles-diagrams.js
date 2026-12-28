import { vertices, charge, chargeTerms } from '../models/molecules-nuclei-particles.js';
import { drawArrow as arrow, COLORS, prefersReducedMotion } from '../core/animlib.js';
import { mount, clamp, mix, tickFont, labelFont, boldTick, boldLabel, text, line, polyline } from '../core/continuous.js';

const checks = vertices.map(([before, after]) =>
  [before.join(' + ') + ' → ' + after.join(' + '), chargeTerms(before) + ' = ' + chargeTerms(after)]);
const summary = vertices.every(([a, b]) => charge(a) === charge(b))
  ? 'Charge is conserved at all four vertices' : 'Charge imbalance';

function wavy( ctx, x0, y0, x1, y1, color, progress ) {
  if ( progress <= 0 ) return;
  const dx = x1 - x0, dy = y1 - y0, length = Math.hypot( dx, dy );
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo( x0, y0 );
  for ( let i = 1; i <= Math.ceil( 120 * progress ); i++ ) {
    const q = Math.min( i / 120, progress );
    const offset = 4 * Math.sin( q * 12 * Math.PI ) / length;
    ctx.lineTo( x0 + dx * q - dy * offset, y0 + dy * q + dx * offset );
  }
  ctx.stroke();
  ctx.restore();
}

function feynmanScene() {
  return { draw( ctx, t, w, h ) {
    // One horizontal time slice for both diagrams. Hold the completed
    // diagrams for three seconds and show them initially with reduced motion.
    const phase = t === 0 && prefersReducedMotion() ? 9 : t % 12;
    const yBottom = h - 28, yTop = 44;
    const yV1 = mix( yBottom, yTop, 1 / 3 ), yV2 = mix( yBottom, yTop, 2 / 3 );
    const timeY = mix( yBottom, yTop, clamp( phase / 9 ) );
    const progress = ( fromY, toY ) => clamp( ( fromY - timeY ) / ( fromY - toY ) );
    function fermion( from, to, color, reverse = false ) {
      const p = progress( from[ 1 ], to[ 1 ] );
      polyline( ctx, [ from, to ], color, 2.2, p );
      if ( p >= 0.6 ) {
        const at = fraction => from.map( ( value, i ) => mix( value, to[ i ], fraction ) );
        arrow( ctx, ...at( reverse ? 0.6 : 0.4 ), ...at( reverse ? 0.4 : 0.6 ), color, 2.2 );
      }
    }
    const mid = w / 2;
    const right = fraction => mid + mid * fraction;
    const stage = Math.floor( phase / 3 );
    if ( stage === 0 || stage === 3 ) {
      text( ctx, stage === 0 ? 'Read both diagrams upward in time' : summary,
        mid, 20, stage === 0 ? COLORS.red : COLORS.green, boldLabel, 'center' );
    } else {
      for ( const panel of [ 0, 1 ] ) {
        const x = mid * ( panel + 0.5 );
        const [ reaction, balance ] = checks[ 2 * panel + stage - 1 ];
        text( ctx, reaction, x, 14, COLORS.green, boldTick, 'center' );
        text( ctx, 'Charge  ' + balance, x, 30, COLORS.green, tickFont, 'center' );
      }
    }
    arrow( ctx, 22, yBottom, 22, yTop, COLORS.gray, 1.5 );
    text( ctx, 'time', 22, yTop - 3, COLORS.gray, tickFont, 'center' );
    line( ctx, mid, 36, mid, h - 12, COLORS.light, 1 );
    if ( phase < 9 ) line( ctx, 22, timeY, w - 6, timeY, COLORS.gray, 1, [ 4, 5 ] );
    const l = [ [ mid * 0.33, yBottom ], [ mid * 0.39, yV1 ], [ mid * 0.33, yTop ] ], r = [ [ mid * 0.86, yBottom ], [ mid * 0.67, yV2 ], [ mid * 0.86, yTop ] ];
    fermion( l[ 0 ], l[ 1 ], COLORS.blue );
    fermion( l[ 1 ], l[ 2 ], COLORS.blue );
    wavy( ctx, ...l[ 1 ], ...r[ 1 ], COLORS.orange, progress( yV1, yV2 ) );
    fermion( r[ 0 ], r[ 1 ], COLORS.blue );
    fermion( r[ 1 ], r[ 2 ], COLORS.blue );
    text( ctx, 'e⁻', mid * 0.33 - 10, yBottom - 5, COLORS.blue, labelFont );
    text( ctx, 'e⁻', mid * 0.86 + 4, yBottom - 5, COLORS.blue, labelFont );
    if ( phase >= 4.5 ) text( ctx, 'virtual γ', mid * 0.53, yV2 - 4, COLORS.orange, tickFont, 'center' );
    text( ctx, 'electron scattering', mid / 2, h - 8, COLORS.gray, boldTick, 'center' );
    const bx = right( 0.14 ), vertex1 = [ right( 0.37 ), yV1 ], vertex2 = [ right( 0.68 ), yV2 ];
    fermion( [ bx, yBottom ], vertex1, COLORS.green );
    fermion( vertex1, [ right( 0.24 ), yTop ], COLORS.green );
    wavy( ctx, ...vertex1, ...vertex2, COLORS.orange, progress( yV1, yV2 ) );
    fermion( vertex2, [ right( 0.9 ), yTop ], COLORS.red );
    fermion( vertex2, [ right( 0.51 ), yTop ], COLORS.purple, true );
    text( ctx, 'n', bx - 7, yBottom - 5, COLORS.green, labelFont );
    if ( phase >= 8.5 ) text( ctx, 'p', right( 0.24 ) - 9, yTop + 10, COLORS.green, labelFont );
    if ( phase >= 4.5 ) text( ctx, 'W⁻', right( 0.51 ), yV2 - 4, COLORS.orange, tickFont );
    if ( phase >= 8.5 ) text( ctx, 'e⁻', right( 0.9 ) + 2, yTop + 8, COLORS.red, labelFont );
    if ( phase >= 8.5 ) text( ctx, 'ν̄ₑ', right( 0.51 ) - 12, yTop + 8, COLORS.purple, labelFont );
    text( ctx, 'beta decay', mid + ( w - mid ) / 2, h - 8, COLORS.gray, boldTick, 'center' );
  } };
}

mount({ 'feynman': feynmanScene });
