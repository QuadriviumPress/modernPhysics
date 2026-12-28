import { FAMILY, TYPE } from '../style.js';
import { startLoop, COLORS } from '../core/animlib.js';

const canvas = document.getElementById( 'canvas' );
const controls = document.getElementById( 'controls' );
const note = document.getElementById( 'note' );
const TAU = 2 * Math.PI;

function clamp( value, min = 0, max = 1 ) { return Math.max( min, Math.min( max, value ) ); }
function mix( a, b, p ) { return a + ( b - a ) * p; }
function pingPong( t, period ) { return 1 - Math.abs( 2 * ( ( t / period ) % 1 ) - 1 ); }
function rgba( hex, alpha ) {
  const n = Number.parseInt( hex.slice( 1 ), 16 );
  return `rgba(${ n >> 16 },${ ( n >> 8 ) & 255 },${ n & 255 },${ alpha })`;
}
// Dense diagrams use a smaller scale to keep annotations within their panels.
const tickFont = TYPE.compactTick + 'px ' + FAMILY;
const labelFont = TYPE.compactLabel + 'px ' + FAMILY;
const boldTick = 'bold ' + tickFont;
const boldLabel = 'bold ' + labelFont;
const boldTitle = 'bold ' + TYPE.compactTitle + 'px ' + FAMILY;
function text( ctx, value, x, y, color = COLORS.gray, font = labelFont, align = 'left' ) {
  ctx.save(); ctx.fillStyle = color; ctx.font = font; ctx.textAlign = align; ctx.fillText( value, x, y ); ctx.restore();
}
function line( ctx, x0, y0, x1, y1, color = COLORS.gray, width = 1.5, dash = [] ) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash( dash );
  ctx.beginPath(); ctx.moveTo( x0, y0 ); ctx.lineTo( x1, y1 ); ctx.stroke(); ctx.restore();
}
function polyline( ctx, points, color, width = 2, progress = 1, dash = [] ) {
  if ( points.length < 2 || progress <= 0 ) return;
  const lengths = points.slice( 1 ).map( ( point, i ) => Math.hypot( point[ 0 ] - points[ i ][ 0 ], point[ 1 ] - points[ i ][ 1 ] ) );
  const target = lengths.reduce( ( a, b ) => a + b, 0 ) * clamp( progress );
  let used = 0;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash( dash ); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo( ...points[ 0 ] );
  for ( let i = 0; i < lengths.length; i++ ) {
    if ( used + lengths[ i ] <= target ) { ctx.lineTo( ...points[ i + 1 ] ); used += lengths[ i ]; continue; }
    const p = clamp( ( target - used ) / lengths[ i ] );
    ctx.lineTo( mix( points[ i ][ 0 ], points[ i + 1 ][ 0 ], p ), mix( points[ i ][ 1 ], points[ i + 1 ][ 1 ], p ) ); break;
  }
  ctx.stroke(); ctx.restore();
}
function rangeControl( labelText, min, max, value, step, onInput ) {
  const label = document.createElement( 'label' ); label.className = 'anim-control'; label.append( `${ labelText } ` );
  const input = document.createElement( 'input' ); input.type = 'range'; input.min = min; input.max = max; input.value = value; input.step = step;
  const output = document.createElement( 'output' ); output.textContent = value;
  input.addEventListener( 'input', () => { output.textContent = input.value; onInput( Number( input.value ) ); } );
  label.append( input, output ); controls.appendChild( label ); return input;
}
function selectControl( labelText, choices, value, onChange ) {
  const label = document.createElement( 'label' ); label.className = 'anim-control'; label.append( `${ labelText } ` );
  const select = document.createElement( 'select' );
  for ( const [ optionValue, optionText ] of choices ) { const option = document.createElement( 'option' ); option.value = optionValue; option.textContent = optionText; select.appendChild( option ); }
  select.value = value; select.addEventListener( 'change', () => onChange( select.value ) ); label.appendChild( select ); controls.appendChild( label );
}
function drawAxes( ctx, mapper, xMin, xMax, yMin, yMax, xLabel = '', yLabel = '' ) {
  line( ctx, mapper.x( xMin ), mapper.y( yMin ), mapper.x( xMax ), mapper.y( yMin ), COLORS.gray, 1 );
  line( ctx, mapper.x( xMin ), mapper.y( yMin ), mapper.x( xMin ), mapper.y( yMax ), COLORS.gray, 1 );
  if ( xLabel ) text( ctx, xLabel, mapper.x( ( xMin + xMax ) / 2 ), mapper.y( yMin ) + 18, COLORS.gray, tickFont, 'center' );
  if ( yLabel ) text( ctx, yLabel, mapper.x( xMin ) + 4, mapper.y( yMax ) + 11, COLORS.gray, tickFont );
}

export { TAU, clamp, mix, pingPong, rgba, tickFont, labelFont, boldTick, boldLabel, boldTitle, text, line, polyline, rangeControl, selectControl, drawAxes };

export function mount(scenes) {
  const factory = scenes[ document.body.dataset.scene ];
  if ( !factory ) throw new Error( `Unknown animation scene: ${ document.body.dataset.scene }` );
  const scene = factory();
  if ( note && scene.note ) note.textContent = scene.note;
  startLoop( { canvas, controls, draw: scene.draw, speed: scene.speed ?? 1 } );
}
