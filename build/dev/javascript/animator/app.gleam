//// Animator -- an application for program-generated drawings.

import builtins
import data
import drawing
import editor
import errors
import examples
import gleam/float
import gleam/int
import gleam/list
import gleam/result
import gleam/string
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
import render
import shape.{type Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = "https://lybahk.github.io/animator-project/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

const palette = ["#ff6b6b", "#feca57", "#48dbfb", "#1dd1a1", "#c792ea", "#ff9ff3"]

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // Every saved drawing: its name and source code.
    library: List(#(String, String)),
    // The name of the open drawing.
    current: String,
    // The code in the editor.
    source: String,
    // The values of the two sliders.
    shape_slider: Int,
    speed: Float,
    // Whether the code editor is shown.
    code_open: Bool,
    // An error message, or a short status when the code runs.
    output: String,
  )
}

pub type Msg {
  // The code in the editor changed.
  SetCode(String)
  // Controls
  SetShape(String)
  SetSpeed(String)
  Restart
  // Drawing library
  SelectDrawing(String)
  NewDrawing
  CreateDrawing(String)
  // Add the extension's demo drawings that aren't in the library yet.
  AddDemos
  // Switch the canvas's neon mode on or off.
  ToggleNeon
  // Switch click-to-grow on or off.
  ToggleGrow
  // Layout controls
  ToggleCode
}

// ── Init ───────────────────────────────────────────────────────────────────────

fn first_name(library: List(#(String, String))) -> String {
  case library {
    [#(name, _), ..] -> name
    [] -> "untitled"
  }
}

// Add the extension's demo drawings that aren't in the library yet.
fn add_demos(library: List(#(String, String))) -> List(#(String, String)) {
  list.fold(
    examples.extension_examples,
    library,
    fn(library: List(#(String, String)), demo: #(String, String)) {
      case list.key_find(library, demo.0) {
        Ok(_) -> library
        Error(Nil) -> list.append(library, [demo])
      }
    },
  )
}

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  // Restore the saved library, or start with the examples.
  let library = case data.load_library() {
    Ok(saved) -> saved
    Error(Nil) -> examples.all
  }
  let library = add_demos(library)
  // Reopen the drawing that was open, if it still exists.
  let current = case data.load_current() {
    Ok(name) ->
      case list.key_find(library, name) {
        Ok(_) -> name
        Error(Nil) -> first_name(library)
      }
    Error(Nil) -> first_name(library)
  }
  let source = result.unwrap(list.key_find(library, current), default_code)
  let model =
    Model(
      library: library,
      current: current,
      source: source,
      shape_slider: 50,
      speed: 1.0,
      code_open: True,
      output: "",
    )
  #(
    model,
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
    ]),
  )
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

fn color_at(i: Int) -> String {
  palette
  |> list.drop(i % 6)
  |> list.first
  |> result.unwrap("#ffffff")
}

// Run the model's code and animate the result. The drawing is replaced on every
// call, even if it is empty (when the code errors) or unchanged. If restart is
// True the animation starts over from the beginning.
fn show(model: Model, restart: Bool) -> #(Model, Effect(Msg)) {
  let #(render_paths, output) = case run_source(model.shape_slider, model.source) {
    Ok(paths) -> #(
      list.index_map(paths, fn(path, i) { render.render_path(path, color_at(i)) }),
      "OK: " <> int.to_string(list.length(paths)) <> " paths",
    )
    Error(msg) -> #([], msg)
  }
  #(
    Model(..model, output: output),
    effect.from(fn(_) {
      case restart {
        True -> render.reset_clock()
        False -> Nil
      }
      render.set_drawing(render_paths)
    }),
  )
}

fn parse_number(text: String) -> Result(Float, Nil) {
  case float.parse(text) {
    Ok(f) -> Ok(f)
    Error(Nil) -> result.map(int.parse(text), int.to_float)
  }
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each edit, save it, then run and animate the code.
    SetCode(text) -> {
      let library =
        list.map(model.library, fn(d) {
          case d.0 == model.current {
            True -> #(d.0, text)
            False -> d
          }
        })
      data.save_library(library)
      show(Model(..model, library: library, source: text), True)
    }

    SetShape(text) ->
      case int.parse(text) {
        Ok(n) -> show(Model(..model, shape_slider: n), False)
        Error(Nil) -> #(model, effect.none())
      }

    SetSpeed(text) ->
      case parse_number(text) {
        Ok(rate) -> #(
          Model(..model, speed: rate),
          effect.from(fn(_) { render.set_speed(rate) }),
        )
        Error(Nil) -> #(model, effect.none())
      }

    Restart -> #(model, effect.from(fn(_) { render.reset_clock() }))

    // Open another saved drawing.
    SelectDrawing(name) ->
      case list.key_find(model.library, name) {
        Ok(source) -> {
          data.save_current(name)
          let #(model, show_effect) =
            show(Model(..model, current: name, source: source), True)
          #(model, effect.batch([editor.mount(source, SetCode), show_effect]))
        }
        Error(Nil) -> #(model, effect.none())
      }

    NewDrawing -> #(
      model,
      effect.from(fn(dispatch) {
        dispatch(CreateDrawing(data.prompt_drawing_name()))
      }),
    )

    ToggleNeon -> #(model, effect.from(fn(_) { render.toggle_neon() }))
    
ToggleGrow -> #(model, effect.from(fn(_) { render.toggle_grow() }))

    AddDemos -> {
      let library = add_demos(model.library)
      data.save_library(library)
      let first = case examples.extension_examples {
        [#(name, _), ..] -> name
        [] -> model.current
      }
      update(Model(..model, library: library), SelectDrawing(first))
    }

    CreateDrawing(raw_name) -> {
      let name = string.trim(raw_name)
      case name, list.key_find(model.library, name) {
        // Cancelled.
        "", _ -> #(model, effect.none())
        // Already exists: just open it.
        _, Ok(_) -> update(model, SelectDrawing(name))
        _, Error(Nil) -> {
          let library = list.append(model.library, [#(name, default_code)])
          data.save_library(library)
          update(Model(..model, library: library), SelectDrawing(name))
        }
      }
    }
  }
}

// ── View ──────────────────────────────────────────────────────────────────

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode),
    ]),
    view_anim(model),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    view_reveal_code(model),
    view_controls(model),
    element.element(
      "canvas",
      [attr.id("animation-canvas"), attr.class("canvas")],
      [],
    ),
    html.pre([attr.class("output")], [html.text(model.output)]),
  ])
}

fn view_controls(model: Model) -> Element(Msg) {
  html.div(
    [
      attr.class("controls"),
      attr.attribute(
        "style",
        "display:flex;flex-wrap:wrap;gap:12px;align-items:center;padding:8px 12px;color:#d4c5a0;",
      ),
    ],
    [
      html.select(
        [
          attr.attribute("data-test-id", "drawing-select"),
          attr.value(model.current),
          event.on_input(SelectDrawing),
        ],
        list.map(model.library, fn(d) {
          html.option(
            [attr.value(d.0), attr.selected(d.0 == model.current)],
            d.0,
          )
        }),
      ),
      html.button(
        [
          event.on_click(ToggleNeon),
          attr.attribute("title", "Dark background, and every shape glows"),
        ],
        [html.text("✦ Neon")],
      ),
      html.label([], [
        html.text("shape "),
        html.input([
          attr.attribute("data-test-id", "shape-slider"),
          attr.type_("range"),
          attr.min("0"),
          attr.max("100"),
          attr.step("1"),
          attr.value(int.to_string(model.shape_slider)),
          event.on_input(SetShape),
        ]),
            html.button(
      [
        event.on_click(ToggleGrow),
        attr.attribute("title", "Click shapes on the canvas to grow more of them"),
      ],
      [html.text("✚ Add")],
    ),
      ]),
      html.label([], [
        html.text("speed "),
        html.input([
          attr.attribute("data-test-id", "speed-slider"),
          attr.type_("range"),
          attr.min("-3"),
          attr.max("3"),
          attr.step("0.1"),
          attr.value(float.to_string(model.speed)),
          event.on_input(SetSpeed),
        ]),
      ]),
      html.button([event.on_click(Restart)], [html.text("⟲ Restart")]),
    ],
  )
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}