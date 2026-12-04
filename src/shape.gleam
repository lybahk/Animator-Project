//// The drawing Path types produced by the evaluator and rendered by the
//// animator.
////
//// The canvas maps a 1000-wide box centred on the origin onto its full size, and
//// x, y, and thickness are all in those units.

/// A point in world coordinates.
pub type Point {
  Point(x: Float, y: Float)
}

/// A color chosen by the user: red, green, and blue in 0..255, or hue in
/// degrees with saturation and lightness in percent.
pub type Color {
  Rgb(r: Int, g: Int, b: Int)
  Hsl(h: Int, s: Int, l: Int)
}

pub type Shape {
  Line(start: Point, end: Point)
  // A full circle, drawn clockwise from its rightmost point.
  Circle(center: Point, radius: Float)
  // Part of a circle between two angles in degrees (0 is right, 90 is down).
  Arc(center: Point, radius: Float, from: Float, to: Float)
  // A closed outline through the points, in order.
  Polygon(points: List(Point))
  // A cubic Bezier curve.
  Curve(start: Point, control1: Point, control2: Point, end: Point)
  // A shape whose outline is drawn in color rather than the app's palette.
  Colored(shape: Shape, color: Color)
  // A shape whose inside is painted with color as its outline is revealed.
  Filled(shape: Shape, color: Color)
  // A shape with a neon glow of color around it; blur is how far it spreads.
  Glow(shape: Shape, color: Color, blur: Float)
  // A shape and its mirror image across the vertical line x = 0.
  Mirror(shape: Shape)
  // copies of a shape, evenly rotated around the centre of the canvas.
  Kaleido(shape: Shape, copies: Int)
}

pub type Path {
  // start and end are the times (in tenths of a second) between which the path is
  // drawn: the reveal runs linearly from nothing at start to the complete shape at
  // end. A path with end <= start appears complete the moment it starts.
  Path(shape: Shape, start: Float, end: Float, thickness: Float)
}
