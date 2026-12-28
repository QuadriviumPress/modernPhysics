import { travelingWave } from '../models/waves.js';
import { DASH, WIDTH } from '../style.js';
import { startLoop, makeMapper, plotCurve, drawZeroLine, plotPoint, COLORS, linspace } from '../core/animlib.js';

const canvas = document.getElementById( 'canvas' );
const controls = document.getElementById( 'controls' );

// Two wavelengths of string, amplitude 1, one cycle of beat per two seconds.
const L = 2;
const A = 1;
const K = 2 * Math.PI;
const OMEGA = Math.PI;
const NODE_SPACING = 0.5; // half a wavelength apart, where sin(Kx) = 0
const xs = linspace( 0, L, 400 );

function draw( ctx, t, width, height ) {
  const mapper = makeMapper( { width, height, xMin: 0, xMax: L, yMin: -2.3, yMax: 2.3 } );
  drawZeroLine( ctx, mapper, 0, L );

  const yRight = xs.map( x => travelingWave(A, K, x, -OMEGA * t) );
  const yLeft = xs.map( x => travelingWave(A, K, x, OMEGA * t) );
  const ySum = xs.map( ( _, i ) => yRight[ i ] + yLeft[ i ] );

  plotCurve( ctx, mapper, xs, yRight, { color: COLORS.blue, dash: DASH.dashed, lineWidth: WIDTH.secondary, alpha: 0.75 } );
  plotCurve( ctx, mapper, xs, yLeft, { color: COLORS.red, dash: DASH.dashed, lineWidth: WIDTH.secondary, alpha: 0.75 } );
  plotCurve( ctx, mapper, xs, ySum, { color: COLORS.green, lineWidth: WIDTH.resultant } );

  for ( let x = 0; x <= L + 1e-9; x += NODE_SPACING ) {
    plotPoint( ctx, mapper, x, 0, { color: COLORS.red, radius: 3.5 } );
  }
}

startLoop( { canvas, draw, controls, speed: 1 } );
