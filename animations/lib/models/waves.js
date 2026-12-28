export const tone = (frequency, time) => Math.sin(2 * Math.PI * frequency * time);
export const beatEnvelope = (difference, time) => 2 * Math.abs(Math.cos(Math.PI * difference * time));
export const modeShape = (n, x) => Math.sin(n * Math.PI * x);
export const travelingWave = (amplitude, k, x, phase) => amplitude * Math.sin(k * x + phase);

export function response( ratio, q ) {
  return 1 / Math.sqrt( ( 1 - ratio * ratio ) ** 2 + ( ratio / q ) ** 2 );
}

export function phaseDegrees( ratio, q ) {
  return ( Math.atan2( ratio / q, 1 - ratio * ratio ) * 180 ) / Math.PI;
}

export function target( x ) {
  return x / Math.PI;
}

export function partialSum( x, n ) {
  let sum = 0;
  for ( let k = 1; k <= n; k++ ) {
    sum += ( ( k % 2 === 0 ) ? -1 : 1 ) / k * Math.sin( k * x );
  }
  return ( 2 / Math.PI ) * sum;
}
