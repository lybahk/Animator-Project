// Trigonometry for the extension's built-ins and curve rendering.
export function sinDegScaled(deg) {
  return Math.round(Math.sin((deg * Math.PI) / 180) * 1000) || 0;
}

export function cosDegScaled(deg) {
  return Math.round(Math.cos((deg * Math.PI) / 180) * 1000) || 0;
}

export function sin(radians) {
  return Math.sin(radians);
}

export function cos(radians) {
  return Math.cos(radians);
}
