import { COLORS } from '../core/animlib.js';
import { mount, TAU, rgba, tickFont, boldTick, boldLabel, boldTitle, text, line, selectControl } from '../core/continuous.js';

function simultaneityScene() {
  let frame = 'ground';
  selectControl( 'Frame:', [ [ 'ground', 'Ground frame' ], [ 'train', 'Train frame' ] ], frame, value => { frame = value; } );
  return { speed: 0.65, draw( ctx, t, w, h ) {
    const phase = t % 5.6; const localT = Math.max( 0, phase - 0.7 ); const v = 0.43; const c = 1; const half = 1.7 * ( frame === 'ground' ? Math.sqrt( 1 - ( v / c ) ** 2 ) : 1 );
    const hitBack = frame === 'ground' ? half / ( c + v ) : half; const hitFront = frame === 'ground' ? half / ( c - v ) : half;
    const scale = Math.min( w / 8.5, h / 3.8 ); const ox = w / 2; const railY = h * 0.73;
    const carCenter = frame === 'ground' ? v * localT : 0; const observer = frame === 'ground' ? 0 : -v * localT;
    const px = x => ox + x * scale;
    line( ctx, 10, railY + 24, w - 10, railY + 24, COLORS.gray, 2 );
    for ( let x = 15; x < w; x += 28 ) line( ctx, x, railY + 18, x + 12, railY + 30, COLORS.light, 2 );
    ctx.fillStyle = rgba( COLORS.blue, 0.11 ); ctx.strokeStyle = COLORS.blue; ctx.lineWidth = 2;
    ctx.fillRect( px( carCenter - half ), railY - 75, 2 * half * scale, 66 ); ctx.strokeRect( px( carCenter - half ), railY - 75, 2 * half * scale, 66 );
    line( ctx, px( carCenter ), railY - 75, px( carCenter ), railY - 9, COLORS.light, 1.5, [ 4, 3 ] );
    for ( const s of [ -1, 1 ] ) { ctx.beginPath(); ctx.fillStyle = COLORS.gray; ctx.arc( px( carCenter + s * half * 0.62 ), railY - 4, 9, 0, TAU ); ctx.fill(); }
    if ( phase < 0.7 ) {
      const a = 1 - phase / 0.7; ctx.beginPath(); ctx.fillStyle = `rgba(217,119,6,${ a })`; ctx.arc( px( carCenter ), railY - 43, 7 + 20 * ( 1 - a ), 0, TAU ); ctx.fill();
      text( ctx, 'source flashes', px( carCenter ), railY - 87, COLORS.orange, boldLabel, 'center' );
    } else {
      const radius = c * localT * scale;
      ctx.save(); ctx.strokeStyle = COLORS.orange; ctx.lineWidth = 2.5; ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.arc( px( 0 ), railY - 43, radius, 0, TAU ); ctx.stroke(); ctx.restore();
    }
    const glow = ( hit, wallX, label ) => { const d = localT - hit; if ( d >= 0 && d < 0.3 ) { ctx.beginPath(); ctx.fillStyle = `rgba(179,58,58,${ 1 - d / 0.3 })`; ctx.arc( px( wallX ), railY - 43, 13, 0, TAU ); ctx.fill(); text( ctx, label, px( wallX ), railY - 91, COLORS.red, boldTick, 'center' ); } };
    glow( hitBack, carCenter - half, 'BACK arrival' ); glow( hitFront, carCenter + half, 'FRONT arrival' );
    ctx.beginPath(); ctx.fillStyle = COLORS.green; ctx.arc( px( observer ), railY + 4, 6, 0, TAU ); ctx.fill();
    text( ctx, frame === 'ground' ? 'ground observer' : 'ground moves left', px( observer ), railY + 48, COLORS.green, tickFont, 'center' );
    const status = localT < Math.min( hitBack, hitFront ) ? 'pulses are in flight' : frame === 'train' ? 'both walls reached together' : localT < hitFront ? 'back wall reached first' : 'front wall reached later';
    text( ctx, `${ frame === 'train' ? 'TRAIN' : 'GROUND' } FRAME: ${ status }`, w / 2, 18, frame === 'train' ? COLORS.blue : COLORS.green, boldTitle, 'center' );
  } };
}

mount({ 'simultaneity': simultaneityScene });
