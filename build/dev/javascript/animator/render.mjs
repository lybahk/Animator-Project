//# sourceMappingURL=render.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
  toggleNeon as toggle_neon,
  toggleGrow as toggle_grow,
} from "./canvas.mjs";
import {
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import { sin, cos } from "./math_ffi.mjs";
import * as $shape from "./shape.mjs";
import {
  Arc,
  Circle,
  Colored,
  Curve,
  Filled,
  Glow,
  Hsl,
  Kaleido,
  Line,
  Mirror,
  Point,
  Polygon,
  Rgb,
} from "./shape.mjs";

export { reset_clock, set_drawing, set_speed, toggle_grow, toggle_neon };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;

export class StyledRenderPath extends $CustomType {
  constructor(points, thickness, color, start, end, fill, glow, blur, copies, mirror) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
    this.fill = fill;
    this.glow = glow;
    this.blur = blur;
    this.copies = copies;
    this.mirror = mirror;
  }
}
export const RenderPath$StyledRenderPath = (points, thickness, color, start, end, fill, glow, blur, copies, mirror) =>
  new StyledRenderPath(points,
  thickness,
  color,
  start,
  end,
  fill,
  glow,
  blur,
  copies,
  mirror);
export const RenderPath$isStyledRenderPath = (value) =>
  value instanceof StyledRenderPath;
export const RenderPath$StyledRenderPath$points = (value) => value.points;
export const RenderPath$StyledRenderPath$0 = (value) => value.points;
export const RenderPath$StyledRenderPath$thickness = (value) => value.thickness;
export const RenderPath$StyledRenderPath$1 = (value) => value.thickness;
export const RenderPath$StyledRenderPath$color = (value) => value.color;
export const RenderPath$StyledRenderPath$2 = (value) => value.color;
export const RenderPath$StyledRenderPath$start = (value) => value.start;
export const RenderPath$StyledRenderPath$3 = (value) => value.start;
export const RenderPath$StyledRenderPath$end = (value) => value.end;
export const RenderPath$StyledRenderPath$4 = (value) => value.end;
export const RenderPath$StyledRenderPath$fill = (value) => value.fill;
export const RenderPath$StyledRenderPath$5 = (value) => value.fill;
export const RenderPath$StyledRenderPath$glow = (value) => value.glow;
export const RenderPath$StyledRenderPath$6 = (value) => value.glow;
export const RenderPath$StyledRenderPath$blur = (value) => value.blur;
export const RenderPath$StyledRenderPath$7 = (value) => value.blur;
export const RenderPath$StyledRenderPath$copies = (value) => value.copies;
export const RenderPath$StyledRenderPath$8 = (value) => value.copies;
export const RenderPath$StyledRenderPath$mirror = (value) => value.mirror;
export const RenderPath$StyledRenderPath$9 = (value) => value.mirror;

export const RenderPath$color = (value) => value.color;
export const RenderPath$end = (value) => value.end;
export const RenderPath$points = (value) => value.points;
export const RenderPath$start = (value) => value.start;
export const RenderPath$thickness = (value) => value.thickness;

class Style extends $CustomType {
  constructor(stroke, fill, glow, blur, copies, mirror) {
    super();
    this.stroke = stroke;
    this.fill = fill;
    this.glow = glow;
    this.blur = blur;
    this.copies = copies;
    this.mirror = mirror;
  }
}

const pi = 3.141592653589793;

function css_color(color) {
  if (color instanceof Rgb) {
    let r = color.r;
    let g = color.g;
    let b = color.b;
    return ((((("rgb(" + $int.to_string(r)) + ", ") + $int.to_string(g)) + ", ") + $int.to_string(
      b,
    )) + ")";
  } else {
    let h = color.h;
    let s = color.s;
    let l = color.l;
    return ((((("hsl(" + $int.to_string(h)) + ", ") + $int.to_string(s)) + "%, ") + $int.to_string(
      l,
    )) + "%)";
  }
}

function sample_loop(loop$i, loop$segments, loop$at, loop$acc) {
  while (true) {
    let i = loop$i;
    let segments = loop$segments;
    let at = loop$at;
    let acc = loop$acc;
    let point = at(divideFloat($int.to_float(i), $int.to_float(segments)));
    let $ = i <= 0;
    if ($) {
      return listPrepend(point, acc);
    } else {
      loop$i = i - 1;
      loop$segments = segments;
      loop$at = at;
      loop$acc = listPrepend(point, acc);
    }
  }
}

/**
 * at(t) for segments + 1 evenly spaced t from 0.0 to 1.0, in order.
 * 
 * @ignore
 */
function sample(segments, at) {
  return sample_loop(segments, segments, at, $List$Empty$const);
}

/**
 * Points along a cubic Bezier curve.
 * 
 * @ignore
 */
function bezier_points(a, b, c, d) {
  return sample(
    48,
    (t) => {
      let u = 1.0 - t;
      let wa = (u * u) * u;
      let wb = ((3.0 * u) * u) * t;
      let wc = ((3.0 * u) * t) * t;
      let wd = (t * t) * t;
      return new Point(
        (((wa * a.x) + (wb * b.x)) + (wc * c.x)) + (wd * d.x),
        (((wa * a.y) + (wb * b.y)) + (wc * c.y)) + (wd * d.y),
      );
    },
  );
}

/**
 * Points along a circle from angle `from` to angle `to` (degrees). Bigger
 * circles and longer sweeps get more segments so they stay smooth.
 * 
 * @ignore
 */
function arc_points(center, radius, from, to) {
  let sweep = to - from;
  let per_circle = $int.min(120, $int.max(24, $float.round(radius / 3.0)));
  let segments = $int.max(
    1,
    $float.round(
      ($float.absolute_value(sweep) / 360.0) * $int.to_float(per_circle),
    ),
  );
  let segments$1 = $int.min(segments, 2000);
  return sample(
    segments$1,
    (t) => {
      let radians = (((from + (sweep * t)) * pi)) / 180.0;
      return new Point(
        center.x + (radius * cos(radians)),
        center.y + (radius * sin(radians)),
      );
    },
  );
}

/**
 * The polyline the pen traces for a shape, in drawing order, and the style
 * its wrappers choose.
 * 
 * @ignore
 */
function describe(loop$s, loop$style) {
  while (true) {
    let s = loop$s;
    let style = loop$style;
    if (s instanceof Line) {
      let a = s.start;
      let b = s.end;
      return [listPrepend(a, listPrepend(b, $List$Empty$const)), style];
    } else if (s instanceof Circle) {
      let center = s.center;
      let radius = s.radius;
      return [arc_points(center, radius, 0.0, 360.0), style];
    } else if (s instanceof Arc) {
      let center = s.center;
      let radius = s.radius;
      let from = s.from;
      let to = s.to;
      return [arc_points(center, radius, from, to), style];
    } else if (s instanceof Polygon) {
      let points = s.points;
      if (points instanceof $Empty) {
        return [$List$Empty$const, style];
      } else {
        let first = points.head;
        return [
          $list.append(points, listPrepend(first, $List$Empty$const)),
          style,
        ];
      }
    } else if (s instanceof Curve) {
      let a = s.start;
      let b = s.control1;
      let c = s.control2;
      let d = s.end;
      return [bezier_points(a, b, c, d), style];
    } else if (s instanceof Colored) {
      let inner = s.shape;
      let color = s.color;
      loop$s = inner;
      loop$style = (() => {
        let $ = style.stroke;
        if ($ === "") {
          return new Style(
            css_color(color),
            style.fill,
            style.glow,
            style.blur,
            style.copies,
            style.mirror,
          );
        } else {
          return style;
        }
      })();
    } else if (s instanceof Filled) {
      let inner = s.shape;
      let color = s.color;
      loop$s = inner;
      loop$style = (() => {
        let $ = style.fill;
        if ($ === "") {
          return new Style(
            style.stroke,
            css_color(color),
            style.glow,
            style.blur,
            style.copies,
            style.mirror,
          );
        } else {
          return style;
        }
      })();
    } else if (s instanceof Glow) {
      let inner = s.shape;
      let color = s.color;
      let blur = s.blur;
      loop$s = inner;
      loop$style = (() => {
        let $ = style.glow;
        if ($ === "") {
          return new Style(
            style.stroke,
            style.fill,
            css_color(color),
            blur,
            style.copies,
            style.mirror,
          );
        } else {
          return style;
        }
      })();
    } else if (s instanceof Mirror) {
      let inner = s.shape;
      loop$s = inner;
      loop$style = new Style(
        style.stroke,
        style.fill,
        style.glow,
        style.blur,
        style.copies,
        true,
      );
    } else {
      let inner = s.shape;
      let copies = s.copies;
      loop$s = inner;
      loop$style = (() => {
        let $ = style.copies;
        if ($ === 1) {
          return new Style(
            style.stroke,
            style.fill,
            style.glow,
            style.blur,
            copies,
            style.mirror,
          );
        } else {
          return style;
        }
      })();
    }
  }
}

/**
 * The path ready for the canvas. color is the app's palette colour, used
 * unless the shape is wrapped in Colored.
 */
export function render_path(path, color) {
  let $ = describe(path.shape, new Style("", "", "", 0.0, 1, false));
  let points = $[0];
  let style = $[1];
  let _block;
  let $1 = style.stroke;
  if ($1 === "") {
    _block = color;
  } else {
    _block = $1;
  }
  let stroke = _block;
  let $2 = (((style.fill === "") && (style.glow === "")) && (style.copies === 1)) && !style.mirror;
  if ($2) {
    return new RenderPath(points, path.thickness, stroke, path.start, path.end);
  } else {
    return new StyledRenderPath(
      points,
      path.thickness,
      stroke,
      path.start,
      path.end,
      style.fill,
      style.glow,
      style.blur,
      style.copies,
      style.mirror,
    );
  }
}
