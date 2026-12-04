//# sourceMappingURL=drawing.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $errors from "./errors.mjs";
import { BadDrawing, EvalError$PathLimit$const } from "./errors.mjs";
import * as $evaluator from "./evaluator.mjs";
import { VData, VInt, VList } from "./evaluator.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
} from "./gleam.mjs";
import * as $limits from "./limits.mjs";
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
  Path,
  Point,
  Polygon,
  Rgb,
} from "./shape.mjs";

function in_range(n, max) {
  return (n >= 0) && (n <= max);
}

function to_color(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(
        new BadDrawing("expected a color: Rgb(r, g, b) or Hsl(h, s, l)"),
      );
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(
          new BadDrawing("expected a color: Rgb(r, g, b) or Hsl(h, s, l)"),
        );
      } else {
        let $2 = $1.tail;
        if ($2 instanceof $Empty) {
          return new Error(
            new BadDrawing("expected a color: Rgb(r, g, b) or Hsl(h, s, l)"),
          );
        } else if ($2.tail instanceof $Empty) {
          let $3 = $.head;
          if ($3 instanceof VInt) {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let $5 = $2.head;
              if ($5 instanceof VInt) {
                let $6 = v.tag;
                if ($6 === "Rgb") {
                  let r = $3[0];
                  let g = $4[0];
                  let b = $5[0];
                  let $7 = (in_range(r, 255) && in_range(g, 255)) && in_range(
                    b,
                    255,
                  );
                  if ($7) {
                    return new Ok(new Rgb(r, g, b));
                  } else {
                    return new Error(
                      new BadDrawing("each part of an Rgb must be 0 to 255"),
                    );
                  }
                } else if ($6 === "Hsl") {
                  let h = $3[0];
                  let s = $4[0];
                  let l = $5[0];
                  let $7 = in_range(s, 100) && in_range(l, 100);
                  if ($7) {
                    return new Ok(new Hsl(h, s, l));
                  } else {
                    return new Error(
                      new BadDrawing(
                        "an Hsl's saturation and lightness must be 0 to 100",
                      ),
                    );
                  }
                } else {
                  return new Error(
                    new BadDrawing(
                      "expected a color: Rgb(r, g, b) or Hsl(h, s, l)",
                    ),
                  );
                }
              } else {
                return new Error(
                  new BadDrawing(
                    "expected a color: Rgb(r, g, b) or Hsl(h, s, l)",
                  ),
                );
              }
            } else {
              return new Error(
                new BadDrawing("expected a color: Rgb(r, g, b) or Hsl(h, s, l)"),
              );
            }
          } else {
            return new Error(
              new BadDrawing("expected a color: Rgb(r, g, b) or Hsl(h, s, l)"),
            );
          }
        } else {
          return new Error(
            new BadDrawing("expected a color: Rgb(r, g, b) or Hsl(h, s, l)"),
          );
        }
      }
    }
  } else {
    return new Error(
      new BadDrawing("expected a color: Rgb(r, g, b) or Hsl(h, s, l)"),
    );
  }
}

function to_point(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(new BadDrawing("expected a Point"));
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(new BadDrawing("expected a Point"));
      } else if ($1.tail instanceof $Empty) {
        let $2 = $.head;
        if ($2 instanceof VInt) {
          let $3 = $1.head;
          if ($3 instanceof VInt && v.tag === "Point") {
            let x = $2[0];
            let y = $3[0];
            return new Ok(new Point($int.to_float(x), $int.to_float(y)));
          } else {
            return new Error(new BadDrawing("expected a Point"));
          }
        } else {
          return new Error(new BadDrawing("expected a Point"));
        }
      } else {
        return new Error(new BadDrawing("expected a Point"));
      }
    }
  } else {
    return new Error(new BadDrawing("expected a Point"));
  }
}

function to_radius(radius) {
  let $ = radius < 0;
  if ($) {
    return new Error(new BadDrawing("a radius can't be negative"));
  } else {
    return new Ok($int.to_float(radius));
  }
}

function to_shape(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      let $1 = v.tag;
      if ($1 === "Circle") {
        return new Error(
          new BadDrawing("a Circle needs a Point and an Int radius"),
        );
      } else if ($1 === "Arc") {
        return new Error(new BadDrawing("an Arc needs a Point and three Ints"));
      } else if ($1 === "Polygon") {
        return new Error(new BadDrawing("a Polygon needs a list of Points"));
      } else {
        return new Error(
          new BadDrawing("a Path's shape must be a recognized shape"),
        );
      }
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        let $2 = $.head;
        if ($2 instanceof VList) {
          let $3 = v.tag;
          if ($3 === "Polygon") {
            let points = $2[0];
            return $result.try$(
              $list.try_map(points, to_point),
              (pts) => {
                if (pts instanceof $Empty) {
                  return new Error(
                    new BadDrawing("a Polygon needs at least two points"),
                  );
                } else if (pts.tail instanceof $Empty) {
                  return new Error(
                    new BadDrawing("a Polygon needs at least two points"),
                  );
                } else {
                  return new Ok(new Polygon(pts));
                }
              },
            );
          } else if ($3 === "Mirror") {
            let inner = $2;
            return $result.map(
              to_shape(inner),
              (var0) => { return new Mirror(var0); },
            );
          } else if ($3 === "Circle") {
            return new Error(
              new BadDrawing("a Circle needs a Point and an Int radius"),
            );
          } else if ($3 === "Arc") {
            return new Error(
              new BadDrawing("an Arc needs a Point and three Ints"),
            );
          } else {
            return new Error(
              new BadDrawing("a Path's shape must be a recognized shape"),
            );
          }
        } else {
          let $3 = v.tag;
          if ($3 === "Mirror") {
            let inner = $2;
            return $result.map(
              to_shape(inner),
              (var0) => { return new Mirror(var0); },
            );
          } else if ($3 === "Circle") {
            return new Error(
              new BadDrawing("a Circle needs a Point and an Int radius"),
            );
          } else if ($3 === "Arc") {
            return new Error(
              new BadDrawing("an Arc needs a Point and three Ints"),
            );
          } else if ($3 === "Polygon") {
            return new Error(new BadDrawing("a Polygon needs a list of Points"));
          } else {
            return new Error(
              new BadDrawing("a Path's shape must be a recognized shape"),
            );
          }
        }
      } else {
        let $2 = $1.tail;
        if ($2 instanceof $Empty) {
          let $3 = v.tag;
          if ($3 === "Line") {
            let start = $.head;
            let end = $1.head;
            return $result.try$(
              to_point(start),
              (a) => {
                return $result.try$(
                  to_point(end),
                  (b) => { return new Ok(new Line(a, b)); },
                );
              },
            );
          } else if ($3 === "Circle") {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let center = $.head;
              let radius = $4[0];
              return $result.try$(
                to_point(center),
                (c) => {
                  return $result.try$(
                    to_radius(radius),
                    (r) => { return new Ok(new Circle(c, r)); },
                  );
                },
              );
            } else {
              return new Error(
                new BadDrawing("a Circle needs a Point and an Int radius"),
              );
            }
          } else if ($3 === "Colored") {
            let inner = $.head;
            let color = $1.head;
            return $result.try$(
              to_shape(inner),
              (s) => {
                return $result.try$(
                  to_color(color),
                  (c) => { return new Ok(new Colored(s, c)); },
                );
              },
            );
          } else if ($3 === "Filled") {
            let inner = $.head;
            let color = $1.head;
            return $result.try$(
              to_shape(inner),
              (s) => {
                return $result.try$(
                  to_color(color),
                  (c) => { return new Ok(new Filled(s, c)); },
                );
              },
            );
          } else if ($3 === "Kaleido") {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let inner = $.head;
              let copies = $4[0];
              return $result.try$(
                to_shape(inner),
                (s) => {
                  let $5 = (copies >= 1) && (copies <= 36);
                  if ($5) {
                    return new Ok(new Kaleido(s, copies));
                  } else {
                    return new Error(
                      new BadDrawing("a Kaleido needs 1 to 36 copies"),
                    );
                  }
                },
              );
            } else {
              return new Error(
                new BadDrawing("a Path's shape must be a recognized shape"),
              );
            }
          } else if ($3 === "Arc") {
            return new Error(
              new BadDrawing("an Arc needs a Point and three Ints"),
            );
          } else if ($3 === "Polygon") {
            return new Error(new BadDrawing("a Polygon needs a list of Points"));
          } else {
            return new Error(
              new BadDrawing("a Path's shape must be a recognized shape"),
            );
          }
        } else {
          let $3 = $2.tail;
          if ($3 instanceof $Empty) {
            let $4 = $2.head;
            if ($4 instanceof VInt) {
              let $5 = v.tag;
              if ($5 === "Glow") {
                let inner = $.head;
                let color = $1.head;
                let blur = $4[0];
                return $result.try$(
                  to_shape(inner),
                  (s) => {
                    return $result.try$(
                      to_color(color),
                      (c) => {
                        let $6 = in_range(blur, 100);
                        if ($6) {
                          return new Ok(new Glow(s, c, $int.to_float(blur)));
                        } else {
                          return new Error(
                            new BadDrawing("a Glow's blur must be 0 to 100"),
                          );
                        }
                      },
                    );
                  },
                );
              } else if ($5 === "Circle") {
                return new Error(
                  new BadDrawing("a Circle needs a Point and an Int radius"),
                );
              } else if ($5 === "Arc") {
                return new Error(
                  new BadDrawing("an Arc needs a Point and three Ints"),
                );
              } else if ($5 === "Polygon") {
                return new Error(
                  new BadDrawing("a Polygon needs a list of Points"),
                );
              } else {
                return new Error(
                  new BadDrawing("a Path's shape must be a recognized shape"),
                );
              }
            } else {
              let $5 = v.tag;
              if ($5 === "Circle") {
                return new Error(
                  new BadDrawing("a Circle needs a Point and an Int radius"),
                );
              } else if ($5 === "Arc") {
                return new Error(
                  new BadDrawing("an Arc needs a Point and three Ints"),
                );
              } else if ($5 === "Polygon") {
                return new Error(
                  new BadDrawing("a Polygon needs a list of Points"),
                );
              } else {
                return new Error(
                  new BadDrawing("a Path's shape must be a recognized shape"),
                );
              }
            }
          } else if ($3.tail instanceof $Empty) {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let $5 = $2.head;
              if ($5 instanceof VInt) {
                let $6 = $3.head;
                if ($6 instanceof VInt) {
                  let $7 = v.tag;
                  if ($7 === "Arc") {
                    let center = $.head;
                    let radius = $4[0];
                    let from = $5[0];
                    let to = $6[0];
                    return $result.try$(
                      to_point(center),
                      (c) => {
                        return $result.try$(
                          to_radius(radius),
                          (r) => {
                            return new Ok(
                              new Arc(
                                c,
                                r,
                                $int.to_float(from),
                                $int.to_float(to),
                              ),
                            );
                          },
                        );
                      },
                    );
                  } else if ($7 === "Curve") {
                    let start = $.head;
                    let control1 = $4;
                    let control2 = $5;
                    let end = $6;
                    return $result.try$(
                      to_point(start),
                      (a) => {
                        return $result.try$(
                          to_point(control1),
                          (b) => {
                            return $result.try$(
                              to_point(control2),
                              (c) => {
                                return $result.try$(
                                  to_point(end),
                                  (d) => {
                                    return new Ok(new Curve(a, b, c, d));
                                  },
                                );
                              },
                            );
                          },
                        );
                      },
                    );
                  } else if ($7 === "Circle") {
                    return new Error(
                      new BadDrawing("a Circle needs a Point and an Int radius"),
                    );
                  } else if ($7 === "Polygon") {
                    return new Error(
                      new BadDrawing("a Polygon needs a list of Points"),
                    );
                  } else {
                    return new Error(
                      new BadDrawing(
                        "a Path's shape must be a recognized shape",
                      ),
                    );
                  }
                } else {
                  let $7 = v.tag;
                  if ($7 === "Curve") {
                    let start = $.head;
                    let control1 = $4;
                    let control2 = $5;
                    let end = $6;
                    return $result.try$(
                      to_point(start),
                      (a) => {
                        return $result.try$(
                          to_point(control1),
                          (b) => {
                            return $result.try$(
                              to_point(control2),
                              (c) => {
                                return $result.try$(
                                  to_point(end),
                                  (d) => {
                                    return new Ok(new Curve(a, b, c, d));
                                  },
                                );
                              },
                            );
                          },
                        );
                      },
                    );
                  } else if ($7 === "Circle") {
                    return new Error(
                      new BadDrawing("a Circle needs a Point and an Int radius"),
                    );
                  } else if ($7 === "Arc") {
                    return new Error(
                      new BadDrawing("an Arc needs a Point and three Ints"),
                    );
                  } else if ($7 === "Polygon") {
                    return new Error(
                      new BadDrawing("a Polygon needs a list of Points"),
                    );
                  } else {
                    return new Error(
                      new BadDrawing(
                        "a Path's shape must be a recognized shape",
                      ),
                    );
                  }
                }
              } else {
                let $6 = v.tag;
                if ($6 === "Curve") {
                  let start = $.head;
                  let control1 = $4;
                  let control2 = $5;
                  let end = $3.head;
                  return $result.try$(
                    to_point(start),
                    (a) => {
                      return $result.try$(
                        to_point(control1),
                        (b) => {
                          return $result.try$(
                            to_point(control2),
                            (c) => {
                              return $result.try$(
                                to_point(end),
                                (d) => { return new Ok(new Curve(a, b, c, d)); },
                              );
                            },
                          );
                        },
                      );
                    },
                  );
                } else if ($6 === "Circle") {
                  return new Error(
                    new BadDrawing("a Circle needs a Point and an Int radius"),
                  );
                } else if ($6 === "Arc") {
                  return new Error(
                    new BadDrawing("an Arc needs a Point and three Ints"),
                  );
                } else if ($6 === "Polygon") {
                  return new Error(
                    new BadDrawing("a Polygon needs a list of Points"),
                  );
                } else {
                  return new Error(
                    new BadDrawing("a Path's shape must be a recognized shape"),
                  );
                }
              }
            } else {
              let $5 = v.tag;
              if ($5 === "Curve") {
                let start = $.head;
                let control1 = $4;
                let control2 = $2.head;
                let end = $3.head;
                return $result.try$(
                  to_point(start),
                  (a) => {
                    return $result.try$(
                      to_point(control1),
                      (b) => {
                        return $result.try$(
                          to_point(control2),
                          (c) => {
                            return $result.try$(
                              to_point(end),
                              (d) => { return new Ok(new Curve(a, b, c, d)); },
                            );
                          },
                        );
                      },
                    );
                  },
                );
              } else if ($5 === "Circle") {
                return new Error(
                  new BadDrawing("a Circle needs a Point and an Int radius"),
                );
              } else if ($5 === "Arc") {
                return new Error(
                  new BadDrawing("an Arc needs a Point and three Ints"),
                );
              } else if ($5 === "Polygon") {
                return new Error(
                  new BadDrawing("a Polygon needs a list of Points"),
                );
              } else {
                return new Error(
                  new BadDrawing("a Path's shape must be a recognized shape"),
                );
              }
            }
          } else {
            let $4 = v.tag;
            if ($4 === "Circle") {
              return new Error(
                new BadDrawing("a Circle needs a Point and an Int radius"),
              );
            } else if ($4 === "Arc") {
              return new Error(
                new BadDrawing("an Arc needs a Point and three Ints"),
              );
            } else if ($4 === "Polygon") {
              return new Error(
                new BadDrawing("a Polygon needs a list of Points"),
              );
            } else {
              return new Error(
                new BadDrawing("a Path's shape must be a recognized shape"),
              );
            }
          }
        }
      }
    }
  } else {
    return new Error(
      new BadDrawing("a Path's shape must be a recognized shape"),
    );
  }
}

function to_path(v) {
  if (v instanceof VData) {
    let $ = v.fields;
    if ($ instanceof $Empty) {
      return new Error(new BadDrawing("some element is not a well-formed path"));
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(
          new BadDrawing("some element is not a well-formed path"),
        );
      } else {
        let $2 = $1.tail;
        if ($2 instanceof $Empty) {
          return new Error(
            new BadDrawing("some element is not a well-formed path"),
          );
        } else {
          let $3 = $2.tail;
          if ($3 instanceof $Empty) {
            return new Error(
              new BadDrawing("some element is not a well-formed path"),
            );
          } else if ($3.tail instanceof $Empty) {
            let $4 = $1.head;
            if ($4 instanceof VInt) {
              let $5 = $2.head;
              if ($5 instanceof VInt) {
                let $6 = $3.head;
                if ($6 instanceof VInt && v.tag === "Path") {
                  let shape = $.head;
                  let start = $4[0];
                  let end = $5[0];
                  let thickness = $6[0];
                  return $result.try$(
                    to_shape(shape),
                    (s) => {
                      return new Ok(
                        new Path(
                          s,
                          $int.to_float(start),
                          $int.to_float(end),
                          $int.to_float(thickness),
                        ),
                      );
                    },
                  );
                } else {
                  return new Error(
                    new BadDrawing("some element is not a well-formed path"),
                  );
                }
              } else {
                return new Error(
                  new BadDrawing("some element is not a well-formed path"),
                );
              }
            } else {
              return new Error(
                new BadDrawing("some element is not a well-formed path"),
              );
            }
          } else {
            return new Error(
              new BadDrawing("some element is not a well-formed path"),
            );
          }
        }
      }
    }
  } else {
    return new Error(new BadDrawing("some element is not a well-formed path"));
  }
}

/**
 * Call the program's draw function on shape_slider, returning its list of
 * paths or the evaluation error, so the app can show failures.
 */
export function try_draw(shape_slider, global) {
  let $ = $evaluator.run(
    "draw",
    listPrepend(new VInt(shape_slider), $List$Empty$const),
    global,
  );
  if ($ instanceof Ok) {
    let $1 = $[0];
    if ($1 instanceof VList) {
      let items = $1[0];
      let $2 = $list.length(items) > $limits.path_limit;
      if ($2) {
        return new Error(EvalError$PathLimit$const);
      } else {
        return $list.try_map(items, to_path);
      }
    } else {
      return new Error(new BadDrawing("return value of draw is not a list"));
    }
  } else {
    return $;
  }
}
