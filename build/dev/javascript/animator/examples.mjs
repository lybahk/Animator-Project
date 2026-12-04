//# sourceMappingURL=examples.mjs.map
import { List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export const all = /* @__PURE__ */ listPrepend(
  [
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {\n  fan(30, Point(-200, -200))\n}\n\nfn fan(n: Int, start: Point) -> List(Path) {\n  case n > 0 {\n    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]\n    False -> []\n  }\n}\n",
  ],
  listPrepend(
    [
      "square_spiral",
      "fn draw(shape_slider: Int) -> List(Path) {\n  let turns = 20 + shape_slider / 4\n  spiral(Point(0, 0), Point(1, 0), 0, turns)\n}\n\nfn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let len = { i / 2 + 1 } * 24\n      let q = Point(p.x + d.x * len, p.y + d.y * len)\n      [\n        Path(Line(p, q), i * 3, i * 3 + 3, 3),\n        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)\n      ]\n    }\n  }\n}\n",
    ],
    listPrepend(
      [
        "string_art",
        "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 8 + shape_slider / 10\n  list.flatten([\n    quadrant(1, 1, n, 0),\n    quadrant(-1, 1, n, n + 1),\n    quadrant(-1, -1, n, { n + 1 } * 2),\n    quadrant(1, -1, n, { n + 1 } * 3),\n  ])\n}\n\nfn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  strings(0, sx, sy, n, base)\n}\n\nfn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let a = Point(sx * 420 * i / n, 0)\n      let b = Point(0, sy * 420 * { n - i } / n)\n      let t = { base + i } * 2\n      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]\n    }\n  }\n}\n",
      ],
      listPrepend(
        [
          "tree",
          "fn draw(shape_slider: Int) -> List(Path) {\n  let depth = 4 + shape_slider / 20\n  branch(Point(0, 420), Point(0, -220), 0, depth)\n}\n\nfn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {\n  case level == depth {\n    True -> []\n    False -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)\n      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)\n      [\n        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),\n        ..list.append(\n          branch(q, left, level + 1, depth),\n          branch(q, right, level + 1, depth),\n        )\n      ]\n    }\n  }\n}\n",
        ],
        $List$Empty$const,
      ),
    ),
  ),
);

/**
 * Extension demos: drawings that use circles, arcs, polygons, curves, colors,
 * fills, glow, mirror, kaleidoscope, and the sin/cos built-ins.
 */
export const extension_examples = /* @__PURE__ */ listPrepend(
  [
    "sunset",
    "fn draw(shape_slider: Int) -> List(Path) {\n  let sun_y = 250 - shape_slider * 3\n  list.flatten([\n    sky(0),\n    [Path(Filled(Circle(Point(0, sun_y), 140), Rgb(255, 190, 60)), 20, 36, 0)],\n    [Path(Filled(Polygon(mountains()), Rgb(40, 30, 70)), 36, 52, 0)],\n    birds(0),\n  ])\n}\n\nfn sky(i: Int) -> List(Path) {\n  case i == 10 {\n    True -> []\n    False -> {\n      let top = 0 - 500 + i * 100\n      let band = Polygon([\n        Point(0 - 500, top),\n        Point(500, top),\n        Point(500, top + 101),\n        Point(0 - 500, top + 101),\n      ])\n      [Path(Filled(band, Hsl(260 - i * 25, 70, 25 + i * 4)), i * 2, i * 2 + 4, 0), ..sky(i + 1)]\n    }\n  }\n}\n\nfn mountains() -> List(Point) {\n  [\n    Point(0 - 500, 500),\n    Point(0 - 500, 220),\n    Point(0 - 250, 120),\n    Point(0, 230),\n    Point(220, 80),\n    Point(500, 210),\n    Point(500, 500),\n  ]\n}\n\nfn birds(i: Int) -> List(Path) {\n  case i == 5 {\n    True -> []\n    False -> {\n      let x = 0 - 300 + i * 130\n      let y = 0 - 300 + { i % 2 } * 60\n      let t = 52 + i * 4\n      let ink = Rgb(30, 20, 40)\n      [\n        Path(Colored(Curve(Point(x - 40, y), Point(x - 25, y - 25), Point(x - 10, y - 20), Point(x, y)), ink), t, t + 4, 4),\n        Path(Colored(Curve(Point(x, y), Point(x + 10, y - 20), Point(x + 25, y - 25), Point(x + 40, y)), ink), t + 4, t + 8, 4),\n        ..birds(i + 1)\n      ]\n    }\n  }\n}\n",
  ],
  listPrepend(
    [
      "flower",
      "fn draw(shape_slider: Int) -> List(Path) {\n  let petals = 5 + shape_slider / 10\n  let center_time = 10 + petals * 4\n  list.flatten([\n    [Path(Colored(Curve(Point(0, 0), Point(80, 150), Point(0 - 80, 300), Point(0, 490)), Rgb(60, 160, 70)), 0, 10, 14)],\n    petal_ring(0, petals, 230, 110, 10),\n    petal_ring(0, petals, 120, 70, 10 + petals * 2),\n    [Path(Filled(Colored(Circle(Point(0, 0), 70), Rgb(120, 70, 20)), Rgb(250, 200, 40)), center_time, center_time + 10, 6)],\n  ])\n}\n\nfn petal_ring(i: Int, n: Int, dist: Int, size: Int, t: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let angle = i * 360 / n\n      let c = Point(dist * cos(angle) / 1000, dist * sin(angle) / 1000)\n      let petal = Filled(Colored(Circle(c, size), Rgb(255, 240, 245)), Hsl(300 + angle / 6, 80, 75 - dist / 20))\n      [Path(petal, t + i * 2, t + i * 2 + 6, 3), ..petal_ring(i + 1, n, dist, size, t)]\n    }\n  }\n}\n",
    ],
    listPrepend(
      [
        "rainbow_beads",
        "fn draw(shape_slider: Int) -> List(Path) {\n  list.flatten([\n    rainbow(0),\n    [Path(Filled(Colored(Polygon(star(0)), Rgb(255, 255, 255)), Rgb(255, 215, 0)), 30, 45, 3)],\n    beads(0, shape_slider),\n  ])\n}\n\nfn rainbow(i: Int) -> List(Path) {\n  case i == 7 {\n    True -> []\n    False -> [\n      Path(Colored(Arc(Point(0, 250), 430 - i * 32, 180, 360), Hsl(i * 45, 85, 60)), i * 3, i * 3 + 12, 28),\n      ..rainbow(i + 1)\n    ]\n  }\n}\n\nfn star(i: Int) -> List(Point) {\n  case i == 10 {\n    True -> []\n    False -> {\n      let r = case i % 2 {\n        0 -> 130\n        _ -> 55\n      }\n      let angle = i * 36 - 90\n      [Point(r * cos(angle) / 1000, 250 + r * sin(angle) / 1000), ..star(i + 1)]\n    }\n  }\n}\n\nfn beads(i: Int, slider: Int) -> List(Path) {\n  case i == 7 {\n    True -> []\n    False -> {\n      let r = 430 - i * 32\n      let angle = 180 + { slider * 18 / 10 + i * 20 } % 180\n      let c = Point(r * cos(angle) / 1000, 250 + r * sin(angle) / 1000)\n      let bead = Filled(Colored(Circle(c, 14), Rgb(255, 255, 255)), Hsl(i * 45, 90, 35))\n      [Path(bead, 45 + i * 2, 50 + i * 2, 3), ..beads(i + 1, slider)]\n    }\n  }\n}\n",
      ],
      listPrepend(
        [
          "snowflake",
          "fn draw(shape_slider: Int) -> List(Path) {\n  let arms = 6\n  let len = 200 + shape_slider * 2\n  let ice = Rgb(80, 160, 255)\n  list.flatten([\n    [Path(Kaleido(Mirror(Glow(Colored(Line(Point(0, 0), Point(0, 0 - len)), Rgb(200, 235, 255)), ice, 20)), arms), 0, 15, 6)],\n    branches(1, len, arms),\n    [Path(Glow(Filled(Colored(Polygon(hexagon(0)), Rgb(255, 255, 255)), Rgb(120, 200, 255)), ice, 30), 30, 40, 3)],\n  ])\n}\n\nfn branches(i: Int, len: Int, arms: Int) -> List(Path) {\n  case i == 5 {\n    True -> []\n    False -> {\n      let y = 0 - len * i / 5\n      let size = 30 + { 5 - i } * 15\n      let branch = Curve(Point(0, y), Point(size / 3, y - size / 3), Point(size * 2 / 3, y - size / 2), Point(size, y - size))\n      let color = Hsl(190 + i * 10, 90, 70)\n      [Path(Kaleido(Mirror(Glow(Colored(branch, color), color, 15)), arms), 10 + i * 3, 18 + i * 3, 4), ..branches(i + 1, len, arms)]\n    }\n  }\n}\n\nfn hexagon(i: Int) -> List(Point) {\n  case i == 6 {\n    True -> []\n    False -> [Point(60 * cos(i * 60) / 1000, 60 * sin(i * 60) / 1000), ..hexagon(i + 1)]\n  }\n}\n",
        ],
        listPrepend(
          [
            "neon_mandala",
            "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 6 + shape_slider / 10\n  let petal = Curve(Point(0, 0 - 60), Point(80, 0 - 150), Point(30, 0 - 300), Point(0, 0 - 380))\n  let dot = Filled(Circle(Point(0, 0 - 250), 25), Hsl(50, 100, 60))\n  list.flatten([\n    rings(0),\n    [Path(Kaleido(Mirror(Glow(Colored(petal, Hsl(320, 90, 65)), Hsl(320, 100, 50), 25)), n), 10, 30, 4)],\n    [Path(Kaleido(Glow(dot, Hsl(50, 100, 50), 30), n), 30, 40, 0)],\n  ])\n}\n\nfn rings(i: Int) -> List(Path) {\n  case i == 4 {\n    True -> []\n    False -> {\n      let hue = 180 + i * 30\n      [Path(Glow(Colored(Circle(Point(0, 0), 80 + i * 100), Hsl(hue, 90, 60)), Hsl(hue, 100, 50), 20), i * 3, i * 3 + 10, 3), ..rings(i + 1)]\n    }\n  }\n}\n",
          ],
          $List$Empty$const,
        ),
      ),
    ),
  ),
);
