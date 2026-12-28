import { resolvingLines, gratingPeak } from "../models/optics-relativity.js";
import { drawArrow as arrow, makeMapper, plotCurve, plotPoint, COLORS, linspace } from '../core/animlib.js';
import { mount, TAU, clamp, mix, pingPong, rgba, tickFont, labelFont, boldTick, boldLabel, boldTitle, text, line, polyline, rangeControl, drawAxes } from '../core/continuous.js';

function huygensScene() {
  let aperture = 5;
  rangeControl( 'Aperture a/λ:', 1, 10, 5, 0.5, value => { aperture = value; } );
  return { speed: 0.55, draw( ctx, t, w, h ) {
    const gateX = w * 0.34, center = h / 2 + 6;
    const lambda = ( h - 68 ) / 12;
    const half = aperture * lambda / 2;
    const top = center - half, bottom = center + half;
    const radius = ( ( t + 1 ) % 2.5 ) * lambda / 2.5;
    ctx.fillStyle = '#e8ecef';
    ctx.fillRect( gateX - 6, 25, 6, top - 25 );
    ctx.fillRect( gateX - 6, bottom, 6, h - bottom - 21 );
    for ( let x = gateX + radius - lambda; x > 0; x -= lambda ) {
      line( ctx, x, top, x, bottom, COLORS.blue, 1.4, [ 4, 3 ] );
    }
    // A new set of secondary sources launches with each incident crest.
    const intervals = Math.ceil( aperture * 2 );
    for ( let i = 0; i <= intervals; i++ ) {
      const y = top + 2 * half * i / intervals;
      ctx.beginPath();
      ctx.strokeStyle = rgba( COLORS.blue, 0.4 );
      ctx.lineWidth = 1.2;
      ctx.arc( gateX, y, radius, -Math.PI / 2, Math.PI / 2 );
      ctx.stroke();
      ctx.beginPath();
      ctx.fillStyle = COLORS.red;
      ctx.arc( gateX, y, 1.6, 0, TAU );
      ctx.fill();
    }
    // Tangent to all wavelets across the slit, then follow the edge wavelets.
    ctx.save();
    ctx.beginPath();
    ctx.rect( gateX, 38, w - gateX, h - 60 );
    ctx.clip();
    for ( let r = radius; r < w - gateX; r += lambda ) {
      ctx.strokeStyle = r === radius ? COLORS.orange : rgba( COLORS.orange, 0.32 );
      ctx.lineWidth = r === radius ? 2.5 : 1.3;
      ctx.beginPath();
      ctx.arc( gateX, top, r, -Math.PI / 2, 0 );
      ctx.lineTo( gateX + r, bottom );
      ctx.arc( gateX, bottom, r, 0, Math.PI / 2 );
      ctx.stroke();
    }
    ctx.restore();
    text( ctx, 'incident crests', 8, 18, COLORS.blue, labelFont );
    text( ctx, 'secondary wavelets', gateX + 12, 18, COLORS.red, labelFont );
    text( ctx, 'forward envelope', w - 12, 34, COLORS.orange, boldLabel, 'right' );
    text( ctx, aperture > 5 ? 'a ≫ λ: nearly ray-like' : aperture < 2.5 ? 'a ≈ λ: strong diffraction' : 'edge wavelets spread into the shadow', w / 2, h - 8, COLORS.gray, boldLabel, 'center' );
  } };
}

function phasorScene() {
  let phi = 60; const N = 6;
  rangeControl( 'Phase φ (°):', 0, 360, 60, 5, value => { phi = value; } );
  return { speed: 0.8, draw( ctx, t, w, h ) {
    const leftW = w * 0.54, unit = Math.min( leftW - 16, h - 72 ) / ( 2 * N ); const base = 0.35 * t; const rel = phi * Math.PI / 180;
    const shown = Math.min( N, Math.floor( ( t % 7 ) / 0.85 ) + 1 ); let x = leftW / 2, y = h / 2 - 10; const start = [ x, y ];
    text( ctx, `adding phasor ${ shown } of ${ N }`, 10, 17, COLORS.blue, boldLabel );
    for ( let i = 0; i < shown; i++ ) { const a = base + i * rel; const nx = x + unit * Math.cos( a ), ny = y - unit * Math.sin( a ); arrow( ctx, x, y, nx, ny, COLORS.blue, 2 ); x = nx; y = ny; }
    arrow( ctx, start[ 0 ], start[ 1 ], x, y, COLORS.red, 2.8 );
    const amp = Math.hypot( x - start[ 0 ], y - start[ 1 ] ) / unit; const intensity = amp * amp;
    text( ctx, `resultant E = ${ amp.toFixed( 2 ) } E₀`, 10, h - 30, COLORS.red, boldLabel );
    text( ctx, `intensity I = ${ intensity.toFixed( 1 ) } I₁`, 10, h - 14, COLORS.red, labelFont );
    ctx.save(); ctx.translate( leftW, 0 ); const xs = linspace( 0, TAU, 360 );
    // The curve and marker describe the same partial sum as the arrows.
    const normalized = phase => {
      const d = Math.sin( phase / 2 );
      return Math.abs( d ) < 1e-10 ? 1 : ( Math.sin( shown * phase / 2 ) / ( shown * d ) ) ** 2;
    };
    const mapper = makeMapper( { width: w - leftW, height: h, xMin: 0, xMax: TAU, yMin: 0, yMax: 1.12, margin: 24 } );
    drawAxes( ctx, mapper, 0, TAU, 0, 1.05, 'φ (0 → 2π)', 'I / (' + shown + '² I₁)' );
    plotCurve( ctx, mapper, xs, xs.map( normalized ), { color: COLORS.green, lineWidth: 2.2 } );
    plotPoint( ctx, mapper, rel, normalized( rel ), { color: COLORS.red, radius: 5 } ); ctx.restore();
  } };
}

function phasorArcScene() {
  return { speed: 0.55, draw( ctx, t, w, h ) {
    // Sample the circular arc itself so its chord agrees with sinc, including at 2π.
    const beta = TAU * clamp( 1.25 * pingPong( t, 10 ) - 0.125 );
    const length = Math.min( w * 0.46, h * 1.45 );
    const origin = [ w * 0.09, h * 0.31 ];
    const points = linspace( 0, 1, 27 ).map( fraction => {
      const angle = beta * ( fraction - 0.5 );
      const dx = beta ? ( Math.sin( angle ) + Math.sin( beta / 2 ) ) / beta : fraction;
      const dy = beta ? ( Math.cos( angle ) - Math.cos( beta / 2 ) ) / beta : 0;
      return [ origin[ 0 ] + length * dx, origin[ 1 ] + length * dy ];
    } );
    const [ x, y ] = points.at( -1 );
    polyline( ctx, points, COLORS.blue, 2 ); for ( let i = 1; i < points.length; i += 3 ) arrow( ctx, ...points[ i - 1 ], ...points[ i ], COLORS.blue, 1 );
    arrow( ctx, ...origin, x, y, COLORS.red, 2.8 );
    const sinc = beta < 1e-6 ? 1 : Math.sin( beta / 2 ) / ( beta / 2 );
    text( ctx, `β = ${ ( beta / Math.PI ).toFixed( 2 ) }π`, 10, 18, COLORS.blue, boldTitle );
    text( ctx, `E/E₀ = |sinc(β/2)| = ${ Math.abs( sinc ).toFixed( 2 ) }`, 10, 36, COLORS.red, boldLabel );
    const barX = w * 0.68, barY = h * 0.42, barW = w * 0.25; text( ctx, 'amplitude', barX, barY - 13, COLORS.gray, labelFont );
    ctx.fillStyle = '#e8ecef'; ctx.fillRect( barX, barY, barW, 18 ); ctx.fillStyle = COLORS.red; ctx.fillRect( barX, barY, barW * Math.abs( sinc ), 18 );
    text( ctx, beta === 0 ? 'straight chain: central maximum' : beta === TAU ? 'closed circle: first minimum' : 'chain curls; its chord shrinks', w / 2, h - 10, COLORS.gray, boldLabel, 'center' );
  } };
}

function wavelengthRgb( wavelength ) {
  if ( wavelength < 500 ) return [ 55, 90, 255 ]; if ( wavelength < 590 ) return [ 40, 205, 90 ]; return [ 255, 65, 45 ];
}
function thinFilmScene() {
  const wavelengths = [ 450, 540, 650 ]; const colors = [ '#315efb', '#24a148', '#d9342b' ]; const n = 1.33;
  return { speed: 0.42, draw( ctx, time, w, h ) {
    const cycle = ( time % 12 ) / 12; const thickness = 320 * ( 1 - cycle ); const leftW = w * 0.55; const top = h * 0.43; const filmPx = 12 + thickness / 9;
    const intensities = wavelengths.map( lambda => Math.sin( TAU * n * thickness / lambda ) ** 2 );
    const rgb = intensities.reduce( ( acc, value, i ) => { const c = wavelengthRgb( wavelengths[ i ] ); return acc.map( ( v, j ) => v + value * c[ j ] ); }, [ 0, 0, 0 ] ).map( v => Math.min( 255, Math.round( v / 1.4 ) ) );
    ctx.fillStyle = `rgb(${ rgb.join( ',' ) })`; ctx.globalAlpha = 0.28; ctx.fillRect( 18, top, leftW - 35, filmPx ); ctx.globalAlpha = 1; line( ctx, 18, top, leftW - 17, top, COLORS.blue, 2 ); line( ctx, 18, top + filmPx, leftW - 17, top + filmPx, COLORS.blue, 2 );
    // Exaggerate the angle for visibility. The curves use normal incidence.
    const hit = leftW * 0.35;
    const run = leftW * 0.18;
    const step = filmPx * Math.tan( Math.asin( Math.sin( Math.atan2( run, top - 30 ) ) / n ) );
    const p0 = [ hit - run, 30 ], p1 = [ hit, top ], p2 = [ hit + step, top + filmPx ], p3 = [ hit + 2 * step, top ], p4 = [ hit + 2 * step + run, 30 ];
    const r1 = [ p0, p1, [ hit + run, 30 ] ]; const r2 = [ p0, p1, p2, p3, p4 ]; const trace = clamp( ( time % 3.4 ) / 3.0 );
    polyline( ctx, r1, COLORS.red, 2.4, trace ); polyline( ctx, r2, COLORS.orange, 2.4, trace );
    text( ctx, 'ray 1: reflection adds π', leftW * 0.32, 17, COLORS.red, tickFont ); text( ctx, 'extra optical path 2nt', 18, top + filmPx + 17, COLORS.orange, tickFont );
    text( ctx, `film drains: t = ${ thickness.toFixed( 0 ) } nm`, 10, h - 12, COLORS.blue, boldLabel );
    ctx.save(); ctx.translate( leftW, 0 ); const panelW = w - leftW; const mapper = makeMapper( { width: panelW, height: h * 0.72, xMin: 0, xMax: 320, yMin: 0, yMax: 1.12, margin: 25 } );
    drawAxes( ctx, mapper, 0, 320, 0, 1.05, 'film thickness (nm)' );
    text( ctx, 'Normalized intensity', panelW / 2, 17, COLORS.gray, boldTick, 'center' );
    const xs = linspace( 0, 320, 240 );
    wavelengths.forEach( ( lambda, i ) => plotCurve( ctx, mapper, xs, xs.map( value => Math.sin( TAU * n * value / lambda ) ** 2 ), { color: colors[ i ], lineWidth: 1.8 } ) );
    intensities.forEach( ( value, i ) => plotPoint( ctx, mapper, thickness, value, { color: colors[ i ], radius: 4 } ) );
    wavelengths.forEach( ( lambda, i ) => text( ctx, lambda + ' nm',
      ( i + 0.5 ) * panelW / 3, h * 0.77 - 4, colors[i], tickFont, 'center' ) );
    const swatchX = 25, swatchY = h * 0.77; ctx.fillStyle = `rgb(${ rgb.join( ',' ) })`; ctx.fillRect( swatchX, swatchY, panelW - 50, 27 ); ctx.strokeStyle = COLORS.gray; ctx.strokeRect( swatchX, swatchY, panelW - 50, 27 );
    text( ctx, thickness < 20 ? 'nearly black film' : 'reflected color', panelW / 2, swatchY + 44, COLORS.gray, boldTick, 'center' ); ctx.restore();
  } };
}

function michelsonScene() {
  return { speed: 0.5, draw( ctx, t, w, h ) {
    const center = [ w * 0.42, h * 0.58 ], source = [ w * 0.08, center[ 1 ] ], mirrorX = [ w * 0.78, center[ 1 ] ], baseY = Math.max( 70, h * 0.16 );
    const fringes = ( t % 10 ) * 0.65; const mirrorY = baseY - 10 * ( fringes / 6.5 ); const detector = [ center[ 0 ], h * 0.9 ];
    line( ctx, center[ 0 ] - 18, center[ 1 ] + 18, center[ 0 ] + 18, center[ 1 ] - 18, '#99aabb', 5 );
    line( ctx, mirrorX[ 0 ], mirrorX[ 1 ] - 24, mirrorX[ 0 ], mirrorX[ 1 ] + 24, COLORS.gray, 5 ); line( ctx, center[ 0 ] - 24, mirrorY, center[ 0 ] + 24, mirrorY, COLORS.gray, 5 );
    const armA = [ center, mirrorX, center, detector ];
    const armB = [ center, [ center[ 0 ], mirrorY ], center, detector ];
    const incoming = center[0] - source[0];
    const tail = detector[1] - center[1];
    const lengthA = 2 * ( mirrorX[0] - center[0] ) + tail;
    const lengthB = 2 * ( center[1] - mirrorY ) + tail;
    const distance = ( t % 3.5 ) / 3.1 * ( incoming + Math.max( lengthA, lengthB ) );
    line( ctx, ...source, ...center, COLORS.light, 1, [ 4, 4 ] );
    polyline( ctx, [ source, center ], COLORS.orange, 2.2, distance / incoming );
    polyline( ctx, armA, rgba( COLORS.red, 0.18 ), 1.2, 1, [ 4, 4 ] ); polyline( ctx, armB, rgba( COLORS.blue, 0.18 ), 1.2, 1, [ 4, 4 ] );
    polyline( ctx, armA, COLORS.red, 2.2, ( distance - incoming ) / lengthA );
    polyline( ctx, armB, COLORS.blue, 2.2, ( distance - incoming ) / lengthB );
    text( ctx, 'source', source[ 0 ], source[ 1 ] - 12, COLORS.orange, tickFont, 'center' ); text( ctx, 'beam splitter', center[ 0 ] + 22, center[ 1 ] + 20, COLORS.gray, tickFont );
    text( ctx, 'movable mirror', center[ 0 ], mirrorY - 10, COLORS.blue, tickFont, 'center' ); text( ctx, 'fixed mirror', mirrorX[ 0 ], mirrorX[ 1 ] - 34, COLORS.red, tickFont, 'center' );
    const radius = Math.min( 55, w * 0.12 ); ctx.save(); ctx.translate( w * 0.86, h * 0.2 ); for ( let i = 0; i < 5; i++ ) { ctx.beginPath(); ctx.strokeStyle = i % 2 ? COLORS.gray : COLORS.blue; ctx.globalAlpha = 0.55; ctx.arc( 0, 0, ( ( i + fringes ) % 5 ) * radius / 5, 0, TAU ); ctx.stroke(); } ctx.restore();
    text( ctx, 'detector fringes', w * 0.86, h * 0.2 + radius + 12, COLORS.gray, tickFont, 'center' );
    text( ctx, `mirror shift δ = ${ ( fringes / 2 ).toFixed( 2 ) } λ`, 10, 18, COLORS.blue, boldLabel ); text( ctx, `${ Math.floor( fringes ) } fringe${ Math.floor( fringes ) === 1 ? '' : 's' } swept past`, 10, 35, COLORS.red, boldLabel );
  } };
}

function gratingScene() {
  return { speed: 0.33, draw( ctx, t, w, h ) {
    // Hold at the first-order Rayleigh limit used in the chapter.
    const threshold = resolvingLines(589.3, 0.6);
    const sweep = pingPong( t, 12 );
    const N = Math.round( sweep < 0.3 ? mix( 250, threshold, sweep / 0.3 ) :
      mix( threshold, 3000, clamp( ( sweep - 0.45 ) / 0.55 ) ) );
    const xs = linspace( 587.8, 590.8, 600 );
    const sinc2 = (x, lambda) => gratingPeak(x, lambda, N);
    const y1 = xs.map( x => sinc2( x, 589.0 ) ); const y2 = xs.map( x => sinc2( x, 589.6 ) ); const sum = y1.map( ( y, i ) => y + y2[ i ] );
    const mapper = makeMapper( { width: w, height: h, xMin: 587.8, xMax: 590.8, yMin: 0, yMax: 2.15, margin: 34 } ); drawAxes( ctx, mapper, 587.8, 590.8, 0, 2.05, '', 'intensity' );
    plotCurve( ctx, mapper, xs, y1, { color: rgba( COLORS.orange, 0.42 ), lineWidth: 1.2 } ); plotCurve( ctx, mapper, xs, y2, { color: rgba( COLORS.red, 0.42 ), lineWidth: 1.2 } ); plotCurve( ctx, mapper, xs, sum, { color: COLORS.orange, lineWidth: 2.5 } );
    const state = N < threshold ? 'below the Rayleigh limit' : N === threshold ? 'Rayleigh threshold: just resolved' : 'resolved: two distinct peaks';
    text( ctx, `illuminated lines N = ${ N }`, w / 2, 18, COLORS.blue, boldTitle, 'center' ); text( ctx, `R = N; ${ state }`, w / 2, 35, N < threshold ? COLORS.red : COLORS.green, boldLabel, 'center' );
    text( ctx, 'wavelength (nm)', w / 2, h - 5, COLORS.gray, tickFont, 'center' );
    for ( const wavelength of [ 589.0, 589.6 ] ) {
      text( ctx, wavelength.toFixed( 1 ), mapper.x( wavelength ), mapper.y( 0 ) + 12, COLORS.gray, tickFont, 'center' );
    }
    line( ctx, mapper.x( 589.0 ), mapper.y( 0 ), mapper.x( 589.0 ), mapper.y( 1 ), COLORS.light, 1, [ 3, 3 ] ); line( ctx, mapper.x( 589.6 ), mapper.y( 0 ), mapper.x( 589.6 ), mapper.y( 1 ), COLORS.light, 1, [ 3, 3 ] );
  } };
}

mount({ 'huygens': huygensScene, 'phasors': phasorScene, 'phasor-arc': phasorArcScene, 'thin-film': thinFilmScene, 'michelson': michelsonScene, 'grating': gratingScene });
