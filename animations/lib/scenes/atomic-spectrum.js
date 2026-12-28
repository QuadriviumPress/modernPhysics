import { levelEnergy, emissionNM } from "../models/atomic.js";
import { drawArrow as arrow, COLORS } from '../core/animlib.js';
import { mount, clamp, mix, rgba, tickFont, boldTick, boldLabel, boldTitle, text, line } from '../core/continuous.js';

function hydrogenScene() {
  const transitions = [ [ 2, 1, 'Lyman', COLORS.purple ], [ 3, 1, 'Lyman', COLORS.purple ], [ 3, 2, 'Balmer', COLORS.green ], [ 4, 2, 'Balmer', COLORS.green ], [ 4, 3, 'Paschen', COLORS.red ], [ 5, 3, 'Paschen', COLORS.red ] ];
  return { speed: 0.55, draw( ctx, t, w, h ) {
    const duration = 2.5, step = Math.floor( t / duration ) % transitions.length, p = ( t % duration ) / duration; const [ ni, nf, series, color ] = transitions[ step ];
    const leftW = w * 0.58, top = 42, bottom = h - 25;
    // Compress the scale as in the chapter figure and keep labels clear of the rules.
    const levelY = n => bottom - ( 1 - 1 / n ) * ( bottom - top );
    for ( let n = 1; n <= 5; n++ ) {
      const y = levelY( n );
      const active = n === ni || n === nf;
      line( ctx, 80, y, leftW - 14, y, active ? color : COLORS.light, active ? 2 : 1 );
      text( ctx, `n=${ n }  ${ levelEnergy(n).toFixed( 2 ) } eV`, 2, y + 4, COLORS.gray, tickFont );
    }
    const x = leftW * 0.72, y0 = levelY( ni ), y1 = levelY( nf ); arrow( ctx, x, y0, x, mix( y0, y1, clamp( p * 1.5 ) ), color, 2.8 );
    const wavelength = emissionNM(ni, nf); const photonP = clamp( ( p - 0.55 ) / 0.4 );
    if ( photonP > 0 ) { const sx = x + 12, ex = mix( sx, leftW - 2, photonP ); ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath(); for ( let xx = sx; xx <= ex; xx += 3 ) { const yy = y1 + 5 * Math.sin( ( xx - sx ) * 0.35 ); if ( xx === sx ) ctx.moveTo( xx, yy ); else ctx.lineTo( xx, yy ); } ctx.stroke(); ctx.restore(); }
    text( ctx, `${ series }: ${ ni } → ${ nf }`, leftW / 2, 17, color, boldTitle, 'center' ); text( ctx, `λ = ${ wavelength.toFixed( 0 ) } nm (${ series === 'Lyman' ? 'UV' : series === 'Balmer' ? 'visible' : 'IR' })`, ( w + leftW ) / 2, 17, color, boldLabel, 'center' );
    const panelX = leftW + 16, panelW = w - panelX - 12; const bands = [ [ 'Lyman', 0.18, COLORS.purple ], [ 'Balmer', 0.5, COLORS.green ], [ 'Paschen', 0.82, COLORS.red ] ];
    for ( const [ index, [ name, frac, c ] ] of bands.entries() ) {
      const y = h * frac;
      const final = index + 1;
      text( ctx, name, panelX, y - 12, c, boldTick );
      line( ctx, panelX, y, panelX + panelW, y, COLORS.light, 1 );
      // Each row spans its own series limit (left) to longest wavelength (right).
      const limit = emissionNM(Infinity, final);
      const first = emissionNM(final + 1, final);
      for ( let initial = final + 1; initial <= 5; initial++ ) {
        const lambda = emissionNM(initial, final);
        const px = panelX + panelW * ( lambda - limit ) / ( first - limit );
        const selected = initial === ni && final === nf;
        line( ctx, px, y - 8, px, y + 8, selected ? c : rgba( c, 0.5 ), selected ? 4 : 1.5 );
      }
      text( ctx, Math.round( limit ) + ' nm', panelX, y + 20, COLORS.gray, tickFont );
      text( ctx, Math.round( first ) + ' nm', panelX + panelW, y + 20, COLORS.gray, tickFont, 'right' );
    }
  } };
}

mount({ 'hydrogen': hydrogenScene });
