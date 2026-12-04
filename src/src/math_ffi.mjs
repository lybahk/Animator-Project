// Trigonometry for the extension's built-ins and curve rendering. Gleam's
// standard library has no trig functions, so these wrap JavaScript's Math.

// sin and cos of an angle in whole degrees, scaled by 1000 and rounded to an
// integer, since the draw language has only integers. `|| 0` turns -0 into 0.
export function sinDegScaled(deg) {
  return Math.round(Math.sin((deg * Math.PI) / 180) * 1000) || 0;
}

export function cosDegScaled(deg) {
  return Math.round(Math.cos((deg * Math.PI) / 180) * 1000) || 0;
}

// sin and cos of an angle in radians, for rendering curves.
export function sin(radians) {
  return Math.sin(radians);
}

export function cos(radians) {
  return Math.cos(radians);
}