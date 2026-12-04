//// The drawings that a browser with no saved library starts with: each one's
//// name and source.

pub const all = [
  #(
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {
  fan(30, Point(-200, -200))
}

fn fan(n: Int, start: Point) -> List(Path) {
  case n > 0 {
    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]
    False -> []
  }
}
",
  ),
  #(
    "square_spiral",
    "fn draw(shape_slider: Int) -> List(Path) {
  let turns = 20 + shape_slider / 4
  spiral(Point(0, 0), Point(1, 0), 0, turns)
}

fn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let len = { i / 2 + 1 } * 24
      let q = Point(p.x + d.x * len, p.y + d.y * len)
      [
        Path(Line(p, q), i * 3, i * 3 + 3, 3),
        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)
      ]
    }
  }
}
",
  ),
  #(
    "string_art",
    "fn draw(shape_slider: Int) -> List(Path) {
  let n = 8 + shape_slider / 10
  list.flatten([
    quadrant(1, 1, n, 0),
    quadrant(-1, 1, n, n + 1),
    quadrant(-1, -1, n, { n + 1 } * 2),
    quadrant(1, -1, n, { n + 1 } * 3),
  ])
}

fn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  strings(0, sx, sy, n, base)
}

fn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  case i > n {
    True -> []
    False -> {
      let a = Point(sx * 420 * i / n, 0)
      let b = Point(0, sy * 420 * { n - i } / n)
      let t = { base + i } * 2
      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]
    }
  }
}
",
  ),
  #(
    "tree",
    "fn draw(shape_slider: Int) -> List(Path) {
  let depth = 4 + shape_slider / 20
  branch(Point(0, 420), Point(0, -220), 0, depth)
}

fn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {
  case level == depth {
    True -> []
    False -> {
      let q = Point(p.x + d.x, p.y + d.y)
      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)
      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)
      [
        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),
        ..list.append(
          branch(q, left, level + 1, depth),
          branch(q, right, level + 1, depth),
        )
      ]
    }
  }
}
",
  ),
]
/// Extension demos: drawings that use circles, arcs, polygons, curves, colors,
/// fills, glow, mirror, kaleidoscope, and the sin/cos built-ins.
pub const extension_examples = [
  #(
    "sunset",
    "fn draw(shape_slider: Int) -> List(Path) {
  let sun_y = 250 - shape_slider * 3
  list.flatten([
    sky(0),
    [Path(Filled(Circle(Point(0, sun_y), 140), Rgb(255, 190, 60)), 20, 36, 0)],
    [Path(Filled(Polygon(mountains()), Rgb(40, 30, 70)), 36, 52, 0)],
    birds(0),
  ])
}

fn sky(i: Int) -> List(Path) {
  case i == 10 {
    True -> []
    False -> {
      let top = 0 - 500 + i * 100
      let band = Polygon([
        Point(0 - 500, top),
        Point(500, top),
        Point(500, top + 101),
        Point(0 - 500, top + 101),
      ])
      [Path(Filled(band, Hsl(260 - i * 25, 70, 25 + i * 4)), i * 2, i * 2 + 4, 0), ..sky(i + 1)]
    }
  }
}

fn mountains() -> List(Point) {
  [
    Point(0 - 500, 500),
    Point(0 - 500, 220),
    Point(0 - 250, 120),
    Point(0, 230),
    Point(220, 80),
    Point(500, 210),
    Point(500, 500),
  ]
}

fn birds(i: Int) -> List(Path) {
  case i == 5 {
    True -> []
    False -> {
      let x = 0 - 300 + i * 130
      let y = 0 - 300 + { i % 2 } * 60
      let t = 52 + i * 4
      let ink = Rgb(30, 20, 40)
      [
        Path(Colored(Curve(Point(x - 40, y), Point(x - 25, y - 25), Point(x - 10, y - 20), Point(x, y)), ink), t, t + 4, 4),
        Path(Colored(Curve(Point(x, y), Point(x + 10, y - 20), Point(x + 25, y - 25), Point(x + 40, y)), ink), t + 4, t + 8, 4),
        ..birds(i + 1)
      ]
    }
  }
}
",
  ),
  #(
    "flower",
    "fn draw(shape_slider: Int) -> List(Path) {
  let petals = 5 + shape_slider / 10
  let center_time = 10 + petals * 4
  list.flatten([
    [Path(Colored(Curve(Point(0, 0), Point(80, 150), Point(0 - 80, 300), Point(0, 490)), Rgb(60, 160, 70)), 0, 10, 14)],
    petal_ring(0, petals, 230, 110, 10),
    petal_ring(0, petals, 120, 70, 10 + petals * 2),
    [Path(Filled(Colored(Circle(Point(0, 0), 70), Rgb(120, 70, 20)), Rgb(250, 200, 40)), center_time, center_time + 10, 6)],
  ])
}

fn petal_ring(i: Int, n: Int, dist: Int, size: Int, t: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let angle = i * 360 / n
      let c = Point(dist * cos(angle) / 1000, dist * sin(angle) / 1000)
      let petal = Filled(Colored(Circle(c, size), Rgb(255, 240, 245)), Hsl(300 + angle / 6, 80, 75 - dist / 20))
      [Path(petal, t + i * 2, t + i * 2 + 6, 3), ..petal_ring(i + 1, n, dist, size, t)]
    }
  }
}
",
  ),
  #(
    "rainbow_beads",
    "fn draw(shape_slider: Int) -> List(Path) {
  list.flatten([
    rainbow(0),
    [Path(Filled(Colored(Polygon(star(0)), Rgb(255, 255, 255)), Rgb(255, 215, 0)), 30, 45, 3)],
    beads(0, shape_slider),
  ])
}

fn rainbow(i: Int) -> List(Path) {
  case i == 7 {
    True -> []
    False -> [
      Path(Colored(Arc(Point(0, 250), 430 - i * 32, 180, 360), Hsl(i * 45, 85, 60)), i * 3, i * 3 + 12, 28),
      ..rainbow(i + 1)
    ]
  }
}

fn star(i: Int) -> List(Point) {
  case i == 10 {
    True -> []
    False -> {
      let r = case i % 2 {
        0 -> 130
        _ -> 55
      }
      let angle = i * 36 - 90
      [Point(r * cos(angle) / 1000, 250 + r * sin(angle) / 1000), ..star(i + 1)]
    }
  }
}

fn beads(i: Int, slider: Int) -> List(Path) {
  case i == 7 {
    True -> []
    False -> {
      let r = 430 - i * 32
      let angle = 180 + { slider * 18 / 10 + i * 20 } % 180
      let c = Point(r * cos(angle) / 1000, 250 + r * sin(angle) / 1000)
      let bead = Filled(Colored(Circle(c, 14), Rgb(255, 255, 255)), Hsl(i * 45, 90, 35))
      [Path(bead, 45 + i * 2, 50 + i * 2, 3), ..beads(i + 1, slider)]
    }
  }
}
",
  ),
  #(
    "snowflake",
    "fn draw(shape_slider: Int) -> List(Path) {
  let arms = 6
  let len = 200 + shape_slider * 2
  let ice = Rgb(80, 160, 255)
  list.flatten([
    [Path(Kaleido(Mirror(Glow(Colored(Line(Point(0, 0), Point(0, 0 - len)), Rgb(200, 235, 255)), ice, 20)), arms), 0, 15, 6)],
    branches(1, len, arms),
    [Path(Glow(Filled(Colored(Polygon(hexagon(0)), Rgb(255, 255, 255)), Rgb(120, 200, 255)), ice, 30), 30, 40, 3)],
  ])
}

fn branches(i: Int, len: Int, arms: Int) -> List(Path) {
  case i == 5 {
    True -> []
    False -> {
      let y = 0 - len * i / 5
      let size = 30 + { 5 - i } * 15
      let branch = Curve(Point(0, y), Point(size / 3, y - size / 3), Point(size * 2 / 3, y - size / 2), Point(size, y - size))
      let color = Hsl(190 + i * 10, 90, 70)
      [Path(Kaleido(Mirror(Glow(Colored(branch, color), color, 15)), arms), 10 + i * 3, 18 + i * 3, 4), ..branches(i + 1, len, arms)]
    }
  }
}

fn hexagon(i: Int) -> List(Point) {
  case i == 6 {
    True -> []
    False -> [Point(60 * cos(i * 60) / 1000, 60 * sin(i * 60) / 1000), ..hexagon(i + 1)]
  }
}
",
  ),
  #(
    "neon_mandala",
    "fn draw(shape_slider: Int) -> List(Path) {
  let n = 6 + shape_slider / 10
  let petal = Curve(Point(0, 0 - 60), Point(80, 0 - 150), Point(30, 0 - 300), Point(0, 0 - 380))
  let dot = Filled(Circle(Point(0, 0 - 250), 25), Hsl(50, 100, 60))
  list.flatten([
    rings(0),
    [Path(Kaleido(Mirror(Glow(Colored(petal, Hsl(320, 90, 65)), Hsl(320, 100, 50), 25)), n), 10, 30, 4)],
    [Path(Kaleido(Glow(dot, Hsl(50, 100, 50), 30), n), 30, 40, 0)],
  ])
}

fn rings(i: Int) -> List(Path) {
  case i == 4 {
    True -> []
    False -> {
      let hue = 180 + i * 30
      [Path(Glow(Colored(Circle(Point(0, 0), 80 + i * 100), Hsl(hue, 90, 60)), Hsl(hue, 100, 50), 20), i * 3, i * 3 + 10, 3), ..rings(i + 1)]
    }
  }
}
",
  ),
]