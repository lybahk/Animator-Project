//# sourceMappingURL=shape.mjs.map
import { CustomType as $CustomType } from "./gleam.mjs";

export class Point extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Point$Point = (x, y) => new Point(x, y);
export const Point$isPoint = (value) => value instanceof Point;
export const Point$Point$x = (value) => value.x;
export const Point$Point$0 = (value) => value.x;
export const Point$Point$y = (value) => value.y;
export const Point$Point$1 = (value) => value.y;

export class Rgb extends $CustomType {
  constructor(r, g, b) {
    super();
    this.r = r;
    this.g = g;
    this.b = b;
  }
}
export const Color$Rgb = (r, g, b) => new Rgb(r, g, b);
export const Color$isRgb = (value) => value instanceof Rgb;
export const Color$Rgb$r = (value) => value.r;
export const Color$Rgb$0 = (value) => value.r;
export const Color$Rgb$g = (value) => value.g;
export const Color$Rgb$1 = (value) => value.g;
export const Color$Rgb$b = (value) => value.b;
export const Color$Rgb$2 = (value) => value.b;

export class Hsl extends $CustomType {
  constructor(h, s, l) {
    super();
    this.h = h;
    this.s = s;
    this.l = l;
  }
}
export const Color$Hsl = (h, s, l) => new Hsl(h, s, l);
export const Color$isHsl = (value) => value instanceof Hsl;
export const Color$Hsl$h = (value) => value.h;
export const Color$Hsl$0 = (value) => value.h;
export const Color$Hsl$s = (value) => value.s;
export const Color$Hsl$1 = (value) => value.s;
export const Color$Hsl$l = (value) => value.l;
export const Color$Hsl$2 = (value) => value.l;

export class Line extends $CustomType {
  constructor(start, end) {
    super();
    this.start = start;
    this.end = end;
  }
}
export const Shape$Line = (start, end) => new Line(start, end);
export const Shape$isLine = (value) => value instanceof Line;
export const Shape$Line$start = (value) => value.start;
export const Shape$Line$0 = (value) => value.start;
export const Shape$Line$end = (value) => value.end;
export const Shape$Line$1 = (value) => value.end;

export class Circle extends $CustomType {
  constructor(center, radius) {
    super();
    this.center = center;
    this.radius = radius;
  }
}
export const Shape$Circle = (center, radius) => new Circle(center, radius);
export const Shape$isCircle = (value) => value instanceof Circle;
export const Shape$Circle$center = (value) => value.center;
export const Shape$Circle$0 = (value) => value.center;
export const Shape$Circle$radius = (value) => value.radius;
export const Shape$Circle$1 = (value) => value.radius;

export class Arc extends $CustomType {
  constructor(center, radius, from, to) {
    super();
    this.center = center;
    this.radius = radius;
    this.from = from;
    this.to = to;
  }
}
export const Shape$Arc = (center, radius, from, to) =>
  new Arc(center, radius, from, to);
export const Shape$isArc = (value) => value instanceof Arc;
export const Shape$Arc$center = (value) => value.center;
export const Shape$Arc$0 = (value) => value.center;
export const Shape$Arc$radius = (value) => value.radius;
export const Shape$Arc$1 = (value) => value.radius;
export const Shape$Arc$from = (value) => value.from;
export const Shape$Arc$2 = (value) => value.from;
export const Shape$Arc$to = (value) => value.to;
export const Shape$Arc$3 = (value) => value.to;

export class Polygon extends $CustomType {
  constructor(points) {
    super();
    this.points = points;
  }
}
export const Shape$Polygon = (points) => new Polygon(points);
export const Shape$isPolygon = (value) => value instanceof Polygon;
export const Shape$Polygon$points = (value) => value.points;
export const Shape$Polygon$0 = (value) => value.points;

export class Curve extends $CustomType {
  constructor(start, control1, control2, end) {
    super();
    this.start = start;
    this.control1 = control1;
    this.control2 = control2;
    this.end = end;
  }
}
export const Shape$Curve = (start, control1, control2, end) =>
  new Curve(start, control1, control2, end);
export const Shape$isCurve = (value) => value instanceof Curve;
export const Shape$Curve$start = (value) => value.start;
export const Shape$Curve$0 = (value) => value.start;
export const Shape$Curve$control1 = (value) => value.control1;
export const Shape$Curve$1 = (value) => value.control1;
export const Shape$Curve$control2 = (value) => value.control2;
export const Shape$Curve$2 = (value) => value.control2;
export const Shape$Curve$end = (value) => value.end;
export const Shape$Curve$3 = (value) => value.end;

export class Colored extends $CustomType {
  constructor(shape, color) {
    super();
    this.shape = shape;
    this.color = color;
  }
}
export const Shape$Colored = (shape, color) => new Colored(shape, color);
export const Shape$isColored = (value) => value instanceof Colored;
export const Shape$Colored$shape = (value) => value.shape;
export const Shape$Colored$0 = (value) => value.shape;
export const Shape$Colored$color = (value) => value.color;
export const Shape$Colored$1 = (value) => value.color;

export class Filled extends $CustomType {
  constructor(shape, color) {
    super();
    this.shape = shape;
    this.color = color;
  }
}
export const Shape$Filled = (shape, color) => new Filled(shape, color);
export const Shape$isFilled = (value) => value instanceof Filled;
export const Shape$Filled$shape = (value) => value.shape;
export const Shape$Filled$0 = (value) => value.shape;
export const Shape$Filled$color = (value) => value.color;
export const Shape$Filled$1 = (value) => value.color;

export class Glow extends $CustomType {
  constructor(shape, color, blur) {
    super();
    this.shape = shape;
    this.color = color;
    this.blur = blur;
  }
}
export const Shape$Glow = (shape, color, blur) => new Glow(shape, color, blur);
export const Shape$isGlow = (value) => value instanceof Glow;
export const Shape$Glow$shape = (value) => value.shape;
export const Shape$Glow$0 = (value) => value.shape;
export const Shape$Glow$color = (value) => value.color;
export const Shape$Glow$1 = (value) => value.color;
export const Shape$Glow$blur = (value) => value.blur;
export const Shape$Glow$2 = (value) => value.blur;

export class Mirror extends $CustomType {
  constructor(shape) {
    super();
    this.shape = shape;
  }
}
export const Shape$Mirror = (shape) => new Mirror(shape);
export const Shape$isMirror = (value) => value instanceof Mirror;
export const Shape$Mirror$shape = (value) => value.shape;
export const Shape$Mirror$0 = (value) => value.shape;

export class Kaleido extends $CustomType {
  constructor(shape, copies) {
    super();
    this.shape = shape;
    this.copies = copies;
  }
}
export const Shape$Kaleido = (shape, copies) => new Kaleido(shape, copies);
export const Shape$isKaleido = (value) => value instanceof Kaleido;
export const Shape$Kaleido$shape = (value) => value.shape;
export const Shape$Kaleido$0 = (value) => value.shape;
export const Shape$Kaleido$copies = (value) => value.copies;
export const Shape$Kaleido$1 = (value) => value.copies;

export class Path extends $CustomType {
  constructor(shape, start, end, thickness) {
    super();
    this.shape = shape;
    this.start = start;
    this.end = end;
    this.thickness = thickness;
  }
}
export const Path$Path = (shape, start, end, thickness) =>
  new Path(shape, start, end, thickness);
export const Path$isPath = (value) => value instanceof Path;
export const Path$Path$shape = (value) => value.shape;
export const Path$Path$0 = (value) => value.shape;
export const Path$Path$start = (value) => value.start;
export const Path$Path$1 = (value) => value.start;
export const Path$Path$end = (value) => value.end;
export const Path$Path$2 = (value) => value.end;
export const Path$Path$thickness = (value) => value.thickness;
export const Path$Path$3 = (value) => value.thickness;
