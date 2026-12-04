//// Convert each shape into a list of points called a RenderPath.

import gleam/float
import gleam/int
import gleam/list
import shape.{
  type Color, type Path, type Point, type Shape, Arc, Circle, Colored, Curve,
  Filled, Glow, Hsl, Kaleido, Line, Mirror, Point, Polygon, Rgb,
}

/// One path as canvas.mjs setDrawing consumes it (field by field): the
/// polyline, stroke colour/width, and the start and end times (in tenths of a second)
/// between which the reveal runs — so the renderer's clock needs no shape
/// knowledge. A StyledRenderPath also has a fill colour and a glow colour
/// ("" for none), the glow's blur, how many rotated copies to draw, and
/// whether to draw each copy's mirror image too.
pub type RenderPath {
  RenderPath(
    points: List(Point),
    thickness: Float,
    color: String,
    start: Float,
    end: Float,
  )
  StyledRenderPath(
    points: List(Point),
    thickness: Float,
    color: String,
    start: Float,
    end: Float,
    fill: String,
    glow: String,
    blur: Float,
    copies: Int,
    mirror: Bool,
  )
}

// ── The canvas (canvas.mjs) ───────────────────────────────────────────────────

/// Replace the drawing being animated in the page's
/// `<canvas id="animation-canvas">` element. If that element doesn't appear within
/// about 10 seconds, this logs an error to the browser console. This keeps the
/// current time, so a drawing that replaces a finished one appears complete. To
/// animate it from the start, also call reset_clock.
@external(javascript, "./canvas.mjs", "setDrawing")
pub fn set_drawing(paths: List(RenderPath)) -> Nil

/// Set the animation's speed, as a multiple of its normal speed: 1.0 is normal and
/// is where it starts, 0.0 pauses, and a negative rate plays it backward.
/// Time stops at the start of the drawing and when its last path finishes, so
/// playing a finished drawing again takes a call to reset_clock.
@external(javascript, "./canvas.mjs", "setSpeed")
pub fn set_speed(rate: Float) -> Nil

/// Jump the animation back to its start, where the canvas is empty.
@external(javascript, "./canvas.mjs", "resetClock")
pub fn reset_clock() -> Nil

/// Switch neon mode on or off: a dark background, and every shape glows in
/// its own colour.
@external(javascript, "./canvas.mjs", "toggleNeon")
pub fn toggle_neon() -> Nil

@external(javascript, "./math_ffi.mjs", "sin")
fn sin(radians: Float) -> Float

@external(javascript, "./math_ffi.mjs", "cos")
fn cos(radians: Float) -> Float


/// Switch click-to-grow on or off: while it is on, clicking a shape on the
/// canvas adds a turned, shrunk, recoloured copy of it.
@external(javascript, "./canvas.mjs", "toggleGrow")
pub fn toggle_grow() -> Nil


/// How the wrappers around a shape say to draw it. The outermost wrapper of
/// each kind wins; "" means none chosen.
type Style {
  Style(
    stroke: String,
    fill: String,
    glow: String,
    blur: Float,
    copies: Int,
    mirror: Bool,
  )
}

/// The path ready for the canvas. color is the app's palette colour, used
/// unless the shape is wrapped in Colored.
pub fn render_path(path: Path, color: String) -> RenderPath {
  let #(points, style) =
    describe(path.shape, Style("", "", "", 0.0, 1, False))
  let stroke = case style.stroke {
    "" -> color
    chosen -> chosen
  }
  case
    style.fill == ""
    && style.glow == ""
    && style.copies == 1
    && !style.mirror
  {
    True -> RenderPath(points, path.thickness, stroke, path.start, path.end)
    False ->
      StyledRenderPath(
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
      )
  }
}

// ── Geometry ──────────────────────────────────────────────────────────────────

/// The polyline the pen traces for a shape, in drawing order, and the style
/// its wrappers choose.
fn describe(s: Shape, style: Style) -> #(List(Point), Style) {
  case s {
    Line(a, b) -> #([a, b], style)
    Circle(center, radius) -> #(arc_points(center, radius, 0.0, 360.0), style)
    Arc(center, radius, from, to) -> #(
      arc_points(center, radius, from, to),
      style,
    )
    // Close the outline by returning to the first point.
    Polygon(points) ->
      case points {
        [first, ..] -> #(list.append(points, [first]), style)
        [] -> #([], style)
      }
    Curve(a, b, c, d) -> #(bezier_points(a, b, c, d), style)
    Colored(inner, color) ->
      describe(inner, case style.stroke {
        "" -> Style(..style, stroke: css_color(color))
        _ -> style
      })
    Filled(inner, color) ->
      describe(inner, case style.fill {
        "" -> Style(..style, fill: css_color(color))
        _ -> style
      })
    Glow(inner, color, blur) ->
      describe(inner, case style.glow {
        "" -> Style(..style, glow: css_color(color), blur: blur)
        _ -> style
      })
    Mirror(inner) -> describe(inner, Style(..style, mirror: True))
    Kaleido(inner, copies) ->
      describe(inner, case style.copies {
        1 -> Style(..style, copies: copies)
        _ -> style
      })
  }
}

const pi = 3.141592653589793

/// Points along a circle from angle `from` to angle `to` (degrees). Bigger
/// circles and longer sweeps get more segments so they stay smooth.
fn arc_points(
  center: Point,
  radius: Float,
  from: Float,
  to: Float,
) -> List(Point) {
  let sweep = to -. from
  let per_circle = int.min(120, int.max(24, float.round(radius /. 3.0)))
  let segments =
    int.max(
      1,
      float.round(
        float.absolute_value(sweep) /. 360.0 *. int.to_float(per_circle),
      ),
    )
  // A sweep of more than a few turns is capped, so one arc can't make the
  // renderer draw millions of points.
  let segments = int.min(segments, 2000)
  sample(segments, fn(t) {
    let radians = { from +. sweep *. t } *. pi /. 180.0
    Point(center.x +. radius *. cos(radians), center.y +. radius *. sin(radians))
  })
}

/// Points along a cubic Bezier curve.
fn bezier_points(a: Point, b: Point, c: Point, d: Point) -> List(Point) {
  sample(48, fn(t) {
    let u = 1.0 -. t
    let wa = u *. u *. u
    let wb = 3.0 *. u *. u *. t
    let wc = 3.0 *. u *. t *. t
    let wd = t *. t *. t
    Point(
      wa *. a.x +. wb *. b.x +. wc *. c.x +. wd *. d.x,
      wa *. a.y +. wb *. b.y +. wc *. c.y +. wd *. d.y,
    )
  })
}

/// at(t) for segments + 1 evenly spaced t from 0.0 to 1.0, in order.
fn sample(segments: Int, at: fn(Float) -> Point) -> List(Point) {
  sample_loop(segments, segments, at, [])
}

fn sample_loop(
  i: Int,
  segments: Int,
  at: fn(Float) -> Point,
  acc: List(Point),
) -> List(Point) {
  let point = at(int.to_float(i) /. int.to_float(segments))
  case i <= 0 {
    True -> [point, ..acc]
    False -> sample_loop(i - 1, segments, at, [point, ..acc])
  }
}

// ── Colors ────────────────────────────────────────────────────────────────────

fn css_color(color: Color) -> String {
  case color {
    Rgb(r, g, b) ->
      "rgb("
      <> int.to_string(r)
      <> ", "
      <> int.to_string(g)
      <> ", "
      <> int.to_string(b)
      <> ")"
    Hsl(h, s, l) ->
      "hsl("
      <> int.to_string(h)
      <> ", "
      <> int.to_string(s)
      <> "%, "
      <> int.to_string(l)
      <> "%)"
  }
}