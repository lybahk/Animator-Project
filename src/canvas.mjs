// The canvas animation loop. The renderer is kept out of Lustre's virtual DOM:
// Gleam computes the full curve of every path once (whenever the code or
// `shape_slider` changes) and pushes it here via `setDrawing`. A single
// requestAnimationFrame loop owns the clock and, each frame, reveals a growing
// prefix of the precomputed points straight to the 2D context. So per frame
// there is no geometry work and no vdom diffing — just canvas strokes — which
// is what lets many paths animate at high frames per second.
//
// Values cross the Gleam/JS boundary directly — no JSON: a Gleam record arrives
// as an object with named fields, and a Gleam list is iterable.


let canvas = null;
let ctx = null;
// { paths: [{ pts, thickness, color, start, end, fill, glow, blur, copies, mirror }] }
let drawing = null;
let rate = 1; // a multiple of normal speed; negative plays the drawing backward
let clock = 0; // the drawing's time, in tenths of a second, in [0, endClock]
let lastTs = 0;
let running = false;
let framesWithoutCanvas = 0;
// Extension: in neon mode the background is dark and every path glows.
let neon = false;
const NEON_BACKGROUND = "#07020f";
const NEON_BLUR = 12; // in world units, for paths without their own Glow
// Extension: the symmetry studio, which applies to every drawing.
let symmetry = 1; // rotated copies of the whole drawing
let mirrorAll = false; // also draw every path's mirror image
let spin = false; // slowly rotate the whole drawing
let spinAngle = 0; // radians
const SPIN_SPEED = 0.6; // radians per second
// Extension: click a shape to grow more of it.
const CLICK_TOLERANCE = 18; // world units from a stroke that count as a hit
const GROW_ANGLE = (25 * Math.PI) / 180; // each new copy turns this much
const GROW_SCALE = 0.88; // and shrinks to this size
const GROW_DURATION = 8; // tenths of a second to draw a new copy
let grown = 0; // how many copies clicks have added, to pick their colours
let growMode = false; // whether clicking the canvas grows shapes

const TENTHS_PER_SECOND = 10;
// How many frames (about 10 seconds' worth) to wait for the canvas to appear
// before reporting that it hasn't.
const MAX_FRAMES_WITHOUT_CANVAS = 600;

// Replace the drawing being animated. `pathList` is the List(RenderPath) built
// by render.gleam; each path's points are packed into a flat Float64Array so
// the per-frame draw loop touches only contiguous numbers.
export function setDrawing(pathList) {
  const paths = [];
  for (const p of pathList) {
    const flat = [];
    for (const q of p.points) flat.push(q.x, q.y);
    paths.push({
      pts: new Float64Array(flat),
      thickness: p.thickness,
      color: p.color,
      start: p.start,
      end: p.end,
      // Only a StyledRenderPath has these (extension); a plain RenderPath
      // gets the defaults.
      fill: p.fill || null,
      glow: p.glow || null,
      blur: p.blur ?? 0,
      copies: p.copies ?? 1,
      mirror: p.mirror ?? false,
    });
  }
  // Keep the current clock across drawing swaps: dragging the shape slider on an
  // already-finished drawing shows the new shape complete, rather than restarting.
  // `endClock` is the moment the last path finishes drawing, past which the frame
  // loop holds time still (see frame).
  drawing = { paths, endClock: drawingEndClock(paths) };
  if (!running) {
    running = true;
    lastTs = performance.now();
    requestAnimationFrame(frame);
  }
}

// The clock at which every path has fully drawn — the largest per-path finish
// time (u = 1). A path finishes at its `end` time, or right at `start` when it
// has no positive duration (end ≤ start, an instant path). An empty drawing
// has nothing to finish, so time runs on unbounded (Infinity).
function drawingEndClock(paths) {
  let end = Infinity;
  for (const p of paths) {
    const finish = Math.max(p.start, p.end);
    end = end === Infinity ? finish : Math.max(end, finish);
  }
  return end;
}

export function setSpeed(r) {
  rate = r;
}

// Switch neon mode on or off.
export function toggleNeon() {
  neon = !neon;
}

// Draw n rotated copies of the whole drawing (1 = normal).
export function setSymmetry(n) {
  symmetry = Math.max(1, Math.min(12, Math.round(n)));
}

// Switch mirroring of the whole drawing on or off.
export function toggleMirror() {
  mirrorAll = !mirrorAll;
}

// Switch slow rotation of the whole drawing on or off.
export function toggleSpin() {
  spin = !spin;
}

// Switch click-to-grow on or off; while it is on, the cursor is a crosshair.
export function toggleGrow() {
  growMode = !growMode;
  if (canvas) canvas.style.cursor = growMode ? "crosshair" : "default";
}

// Jump the animation back to the start (empty canvas).
export function resetClock() {
  clock = 0;
}

function frame(ts) {
  // Cap dt so a backgrounded/paused tab can't jump the clock far ahead.
  const dt = Math.min((ts - lastTs) / 1000, 0.1);
  lastTs = ts;
  // The clock runs forward, each path drawing in over its window and then
  // staying; there is no loop back to an empty canvas. It is bounded at both
  // ends: reverse rewinds only as far as the start (0), and forward stops the
  // instant the last path has fully drawn (endClock), so time never runs on past
  // a finished drawing.
  clock += dt * rate * TENTHS_PER_SECOND;
  clock = clamp(clock, 0, drawing.endClock);
  if (spin) spinAngle = (spinAngle + dt * SPIN_SPEED) % (2 * Math.PI);
  render();
  requestAnimationFrame(frame);
}

// Match the backing store to the element's CSS size (× device pixel ratio) so
// the drawing stays crisp; only touched when the size actually changes.
function ensureSize() {
  const dpr = window.devicePixelRatio || 1;
  const w = Math.round(canvas.clientWidth * dpr);
  const h = Math.round(canvas.clientHeight * dpr);
  if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
    canvas.width = w;
    canvas.height = h;
  }
}

// Find the page's canvas, which Lustre can add to the page after the first drawing
// arrives. Returns whether it is there.
function findCanvas() {
  const el = document.getElementById("animation-canvas");
  if (!el) {
    framesWithoutCanvas += 1;
    if (framesWithoutCanvas === MAX_FRAMES_WITHOUT_CANVAS) {
      console.error('The page has no <canvas id="animation-canvas"> element to draw on.');
    }
    return false;
  }
  if (el !== canvas) {
    canvas = el;
    ctx = canvas.getContext("2d");
    canvas.addEventListener("click", onCanvasClick);
        canvas.style.cursor = growMode ? "crosshair" : "default";
  }
  return true;
}

function render() {
  if (!findCanvas()) return;
  ensureSize();
  const w = canvas.width;
  const h = canvas.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  if (neon) {
    ctx.fillStyle = NEON_BACKGROUND;
    ctx.fillRect(0, 0, w, h);
  }
  // Draw functions work in a 0..1000 world centred on the origin: scale it to
  // fill the canvas and translate (0, 0) to the middle, so positive coordinates
  // run toward the bottom-right corner.
  ctx.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);
  ctx.rotate(spinAngle);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const p of drawing.paths) {
    // Each path is revealed by a parameter u ∈ [0, 1] that advances at a steady
    // rate. A path is complete once u reaches 1.
    const u = penU(p);
    // `u` clamps to 0 both before a path starts and at the very instant it
    // does, so it can't tell "not yet" from "just begun". Gate on the start
    // time instead, so a just-begun path is shown at rest at u = 0
    // rather than staying hidden until the clock advances.
    if (clock >= p.start) {
      drawCopies(p, u, w / 1000);
    }
  }
}

// How much of a path is revealed now: its parameter u ∈ [0, 1], advancing
// linearly from its start time to its end time — 0 before it starts, 1 once
// done. A path with no positive duration (end ≤ start) appears complete the
// moment it starts.
function penU(p) {
  const duration = p.end - p.start;
  if (duration <= 0) return clock >= p.start ? 1 : 0;
  const u = (clock - p.start) / duration;
  return u < 0 ? 0 : u > 1 ? 1 : u;
}

function clamp(x, lo, hi) {
  return x < lo ? lo : x > hi ? hi : x;
}

// Extension: draw a path's rotated copies (Kaleido) and their mirror images
// (Mirror) around the canvas centre, with its glow. Rotating and flipping
// keep lengths the same, so thickness is unchanged. shadowBlur is in device
// pixels, so `scale` (device pixels per world unit) converts the blur.
function drawCopies(p, u, scale) {
  const glow = p.glow || (neon ? p.color : null);
  if (glow) {
    ctx.shadowColor = glow;
    ctx.shadowBlur = (p.glow ? p.blur : NEON_BLUR) * scale;
  } else {
    ctx.shadowBlur = 0;
  }
  // A path's own Kaleido copies, repeated for each copy of the symmetry
  // studio, so the two multiply.
  const copies = Math.max(1, p.copies) * symmetry;
  const mirror = p.mirror || mirrorAll;
  for (let k = 0; k < copies; k++) {
    ctx.save();
    ctx.rotate((2 * Math.PI * k) / copies);
    drawUpToU(p, u);
    if (mirror) {
      ctx.scale(-1, 1);
      drawUpToU(p, u);
    }
    ctx.restore();
  }
  ctx.shadowBlur = 0;
}

// Stroke the first `u` fraction of a path's polyline, interpolating the final
// partial segment so the curve reveals smoothly rather than a vertex at a time.
function drawUpToU(p, u) {
  const pts = p.pts;
  const count = pts.length / 2;
  if (count < 2) return;
  const segs = count - 1;
  const f = u * segs;
  const k = Math.min(segs, Math.floor(f));
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 1; i <= k; i++) ctx.lineTo(pts[2 * i], pts[2 * i + 1]);
  const frac = f - k;
  if (k < segs && frac > 0) {
    const ax = pts[2 * k];
    const ay = pts[2 * k + 1];
    const bx = pts[2 * k + 2];
    const by = pts[2 * k + 3];
    ctx.lineTo(ax + (bx - ax) * frac, ay + (by - ay) * frac);
  }
  // Extension: a filled shape paints the region its revealed outline encloses
  // so far, so the fill follows the pen (a filled circle sweeps in like a fan).
  if (p.fill) {
    ctx.fillStyle = p.fill;
    ctx.fill();
  }
  // A thickness of 0 means no outline. (The canvas ignores lineWidth = 0 and
  // would keep the previous path's width.)
  if (p.thickness > 0) {
    ctx.lineWidth = p.thickness;
    ctx.strokeStyle = p.color;
    ctx.stroke();
  }
}

// ── Extension: click a shape to grow more of it ──────────────────────────────

// Turn a click into world coordinates (undoing the spin), find the shape
// under it, and add a turned, shrunk, recoloured copy that draws itself in.
function onCanvasClick(event) {
    if (!growMode || !drawing) return;
  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  const sx = ((event.clientX - rect.left) / rect.width) * 1000 - 500;
  const sy = ((event.clientY - rect.top) / rect.height) * 1000 - 500;
  const c = Math.cos(-spinAngle);
  const s = Math.sin(-spinAngle);
  const hit = pathAt(sx * c - sy * s, sx * s + sy * c);
  if (hit) grow(hit);
}

// The path drawn at world point (x, y), checking every rotated and mirrored
// copy that is on screen, or null if there is none.
function pathAt(x, y) {
  let best = null;
  let bestDistance = CLICK_TOLERANCE;
  for (const p of drawing.paths) {
    if (clock < p.start) continue;
    const copies = Math.max(1, p.copies) * symmetry;
    const flips = p.mirror || mirrorAll ? [1, -1] : [1];
    for (let k = 0; k < copies; k++) {
      // Undo this copy's rotation to compare with the original points.
      const a = (-2 * Math.PI * k) / copies;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      for (const flip of flips) {
        const lx = (x * ca - y * sa) * flip;
        const ly = x * sa + y * ca;
        if (p.fill && insidePolygon(p.pts, lx, ly)) return p;
        const d = distanceToPolyline(p.pts, lx, ly) - p.thickness / 2;
        if (d < bestDistance) {
          bestDistance = d;
          best = p;
        }
      }
    }
  }
  return best;
}

// Add a copy of path p, turned and shrunk around its own centre, in the next
// colour, starting to draw now.
function grow(p) {
  const pts = p.pts;
  const n = pts.length / 2;
  let cx = 0;
  let cy = 0;
  for (let i = 0; i < n; i++) {
    cx += pts[2 * i];
    cy += pts[2 * i + 1];
  }
  cx /= n;
  cy /= n;
  const c = Math.cos(GROW_ANGLE) * GROW_SCALE;
  const s = Math.sin(GROW_ANGLE) * GROW_SCALE;
  const out = new Float64Array(pts.length);
  for (let i = 0; i < n; i++) {
    const dx = pts[2 * i] - cx;
    const dy = pts[2 * i + 1] - cy;
    out[2 * i] = cx + dx * c - dy * s;
    out[2 * i + 1] = cy + dx * s + dy * c;
  }
  grown += 1;
  const hue = (grown * 47) % 360;
  drawing.paths.push({
    ...p,
    pts: out,
    color: `hsl(${hue}, 90%, 65%)`,
    fill: p.fill ? `hsl(${hue}, 85%, 55%)` : null,
    glow: p.glow ? `hsl(${hue}, 100%, 55%)` : null,
    start: clock,
    end: clock + GROW_DURATION,
  });
  drawing.endClock = Math.max(drawing.endClock, clock + GROW_DURATION);
}

// The shortest distance from (x, y) to a polyline of flat points.
function distanceToPolyline(pts, x, y) {
  let best = Infinity;
  for (let i = 0; i + 3 < pts.length; i += 2) {
    const ax = pts[i];
    const ay = pts[i + 1];
    const bx = pts[i + 2];
    const by = pts[i + 3];
    const dx = bx - ax;
    const dy = by - ay;
    const len2 = dx * dx + dy * dy;
    const t = len2 === 0 ? 0 : clamp(((x - ax) * dx + (y - ay) * dy) / len2, 0, 1);
    best = Math.min(best, Math.hypot(x - (ax + t * dx), y - (ay + t * dy)));
  }
  return best;
}

// Whether (x, y) is inside the polygon of flat points (even-odd rule).
function insidePolygon(pts, x, y) {
  let inside = false;
  const n = pts.length / 2;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = pts[2 * i];
    const yi = pts[2 * i + 1];
    const xj = pts[2 * j];
    const yj = pts[2 * j + 1];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}