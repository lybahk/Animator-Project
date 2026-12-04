//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(library, current, source, shape_slider, speed, code_open, output) {
    super();
    this.library = library;
    this.current = current;
    this.source = source;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.code_open = code_open;
    this.output = output;
  }
}
export const Model$Model = (library, current, source, shape_slider, speed, code_open, output) =>
  new Model(library, current, source, shape_slider, speed, code_open, output);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$library = (value) => value.library;
export const Model$Model$0 = (value) => value.library;
export const Model$Model$current = (value) => value.current;
export const Model$Model$1 = (value) => value.current;
export const Model$Model$source = (value) => value.source;
export const Model$Model$2 = (value) => value.source;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$5 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$6 = (value) => value.output;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class Restart extends $CustomType {}
export const Msg$Restart$const = new Restart();
export const Msg$Restart = () => Msg$Restart$const;
export const Msg$isRestart = (value) => value instanceof Restart;

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NewDrawing extends $CustomType {}
export const Msg$NewDrawing$const = new NewDrawing();
export const Msg$NewDrawing = () => Msg$NewDrawing$const;
export const Msg$isNewDrawing = (value) => value instanceof NewDrawing;

export class CreateDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CreateDrawing = ($0) => new CreateDrawing($0);
export const Msg$isCreateDrawing = (value) => value instanceof CreateDrawing;
export const Msg$CreateDrawing$0 = (value) => value[0];

export class AddDemos extends $CustomType {}
export const Msg$AddDemos$const = new AddDemos();
export const Msg$AddDemos = () => Msg$AddDemos$const;
export const Msg$isAddDemos = (value) => value instanceof AddDemos;

export class ToggleNeon extends $CustomType {}
export const Msg$ToggleNeon$const = new ToggleNeon();
export const Msg$ToggleNeon = () => Msg$ToggleNeon$const;
export const Msg$isToggleNeon = (value) => value instanceof ToggleNeon;

export class ToggleGrow extends $CustomType {}
export const Msg$ToggleGrow$const = new ToggleGrow();
export const Msg$ToggleGrow = () => Msg$ToggleGrow$const;
export const Msg$isToggleGrow = (value) => value instanceof ToggleGrow;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const palette = /* @__PURE__ */ listPrepend(
  "#ff6b6b",
  listPrepend(
    "#feca57",
    listPrepend(
      "#48dbfb",
      listPrepend(
        "#1dd1a1",
        listPrepend("#c792ea", listPrepend("#ff9ff3", $List$Empty$const)),
      ),
    ),
  ),
);

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://lybahk.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function first_name(library) {
  if (library instanceof $Empty) {
    return "untitled";
  } else {
    let name = library.head[0];
    return name;
  }
}

function add_demos(library) {
  return $list.fold(
    $examples.extension_examples,
    library,
    (library, demo) => {
      let $ = $list.key_find(library, demo[0]);
      if ($ instanceof Ok) {
        return library;
      } else {
        return $list.append(library, listPrepend(demo, $List$Empty$const));
      }
    },
  );
}

export function init(_) {
  let _block;
  let $ = $data.load_library();
  if ($ instanceof Ok) {
    let saved = $[0];
    _block = saved;
  } else {
    _block = $examples.all;
  }
  let library = _block;
  let library$1 = add_demos(library);
  let _block$1;
  let $1 = $data.load_current();
  if ($1 instanceof Ok) {
    let name = $1[0];
    let $2 = $list.key_find(library$1, name);
    if ($2 instanceof Ok) {
      _block$1 = name;
    } else {
      _block$1 = first_name(library$1);
    }
  } else {
    _block$1 = first_name(library$1);
  }
  let current = _block$1;
  let source = $result.unwrap($list.key_find(library$1, current), default_code);
  let model = new Model(library$1, current, source, 50, 1.0, true, "");
  return [
    model,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function color_at(i) {
  let _pipe = palette;
  let _pipe$1 = $list.drop(_pipe, i % 6);
  let _pipe$2 = $list.first(_pipe$1);
  return $result.unwrap(_pipe$2, "#ffffff");
}

function show(model, restart) {
  let _block;
  let $1 = run_source(model.shape_slider, model.source);
  if ($1 instanceof Ok) {
    let paths = $1[0];
    _block = [
      $list.index_map(
        paths,
        (path, i) => { return $render.render_path(path, color_at(i)); },
      ),
      ("OK: " + $int.to_string($list.length(paths))) + " paths",
    ];
  } else {
    let msg = $1[0];
    _block = [$List$Empty$const, msg];
  }
  let $ = _block;
  let render_paths = $[0];
  let output = $[1];
  return [
    new Model(
      model.library,
      model.current,
      model.source,
      model.shape_slider,
      model.speed,
      model.code_open,
      output,
    ),
    $effect.from(
      (_) => {
        if (restart) {
          $render.reset_clock();
        } else {
          undefined;
        }
        return $render.set_drawing(render_paths);
      },
    ),
  ];
}

function parse_number(text) {
  let $ = $float.parse(text);
  if ($ instanceof Ok) {
    return $;
  } else {
    return $result.map($int.parse(text), $int.to_float);
  }
}

export function update(loop$model, loop$msg) {
  while (true) {
    let model = loop$model;
    let msg = loop$msg;
    if (msg instanceof SetCode) {
      let text = msg[0];
      let library = $list.map(
        model.library,
        (d) => {
          let $ = d[0] === model.current;
          if ($) {
            return [d[0], text];
          } else {
            return d;
          }
        },
      );
      $data.save_library(library);
      return show(
        new Model(
          library,
          model.current,
          text,
          model.shape_slider,
          model.speed,
          model.code_open,
          model.output,
        ),
        true,
      );
    } else if (msg instanceof SetShape) {
      let text = msg[0];
      let $ = $int.parse(text);
      if ($ instanceof Ok) {
        let n = $[0];
        return show(
          new Model(
            model.library,
            model.current,
            model.source,
            n,
            model.speed,
            model.code_open,
            model.output,
          ),
          false,
        );
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof SetSpeed) {
      let text = msg[0];
      let $ = parse_number(text);
      if ($ instanceof Ok) {
        let rate = $[0];
        return [
          new Model(
            model.library,
            model.current,
            model.source,
            model.shape_slider,
            rate,
            model.code_open,
            model.output,
          ),
          $effect.from((_) => { return $render.set_speed(rate); }),
        ];
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof Restart) {
      return [model, $effect.from((_) => { return $render.reset_clock(); })];
    } else if (msg instanceof SelectDrawing) {
      let name = msg[0];
      let $ = $list.key_find(model.library, name);
      if ($ instanceof Ok) {
        let source = $[0];
        $data.save_current(name);
        let $1 = show(
          new Model(
            model.library,
            name,
            source,
            model.shape_slider,
            model.speed,
            model.code_open,
            model.output,
          ),
          true,
        );
        let model$1 = $1[0];
        let show_effect = $1[1];
        return [
          model$1,
          $effect.batch(
            listPrepend(
              $editor.mount(source, (var0) => { return new SetCode(var0); }),
              listPrepend(show_effect, $List$Empty$const),
            ),
          ),
        ];
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof NewDrawing) {
      return [
        model,
        $effect.from(
          (dispatch) => {
            return dispatch(new CreateDrawing($data.prompt_drawing_name()));
          },
        ),
      ];
    } else if (msg instanceof CreateDrawing) {
      let raw_name = msg[0];
      let name = $string.trim(raw_name);
      let $ = $list.key_find(model.library, name);
      if (name === "") {
        return [model, $effect.none()];
      } else if ($ instanceof Ok) {
        loop$model = model;
        loop$msg = new SelectDrawing(name);
      } else {
        let library = $list.append(
          model.library,
          listPrepend([name, default_code], $List$Empty$const),
        );
        $data.save_library(library);
        loop$model = new Model(
          library,
          model.current,
          model.source,
          model.shape_slider,
          model.speed,
          model.code_open,
          model.output,
        );
        loop$msg = new SelectDrawing(name);
      }
    } else if (msg instanceof AddDemos) {
      let library = add_demos(model.library);
      $data.save_library(library);
      let _block;
      let $ = $examples.extension_examples;
      if ($ instanceof $Empty) {
        _block = model.current;
      } else {
        let name = $.head[0];
        _block = name;
      }
      let first = _block;
      loop$model = new Model(
        library,
        model.current,
        model.source,
        model.shape_slider,
        model.speed,
        model.code_open,
        model.output,
      );
      loop$msg = new SelectDrawing(first);
    } else if (msg instanceof ToggleNeon) {
      return [model, $effect.from((_) => { return $render.toggle_neon(); })];
    } else if (msg instanceof ToggleGrow) {
      return [model, $effect.from((_) => { return $render.toggle_grow(); })];
    } else {
      return [
        new Model(
          model.library,
          model.current,
          model.source,
          model.shape_slider,
          model.speed,
          !model.code_open,
          model.output,
        ),
        $effect.none(),
      ];
    }
  }
}

function view_controls(model) {
  return $html.div(
    listPrepend(
      $attr.class$("controls"),
      listPrepend(
        $attr.attribute(
          "style",
          "display:flex;flex-wrap:wrap;gap:12px;align-items:center;padding:8px 12px;color:#d4c5a0;",
        ),
        $List$Empty$const,
      ),
    ),
    listPrepend(
      $html.select(
        listPrepend(
          $attr.attribute("data-test-id", "drawing-select"),
          listPrepend(
            $attr.value(model.current),
            listPrepend(
              $event.on_input((var0) => { return new SelectDrawing(var0); }),
              $List$Empty$const,
            ),
          ),
        ),
        $list.map(
          model.library,
          (d) => {
            return $html.option(
              listPrepend(
                $attr.value(d[0]),
                listPrepend(
                  $attr.selected(d[0] === model.current),
                  $List$Empty$const,
                ),
              ),
              d[0],
            );
          },
        ),
      ),
      listPrepend(
        $html.button(
          listPrepend(
            $event.on_click(Msg$ToggleNeon$const),
            listPrepend(
              $attr.attribute("title", "Dark background, and every shape glows"),
              $List$Empty$const,
            ),
          ),
          listPrepend($html.text("✦ Neon"), $List$Empty$const),
        ),
        listPrepend(
          $html.label(
            $List$Empty$const,
            listPrepend(
              $html.text("shape "),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.attribute("data-test-id", "shape-slider"),
                    listPrepend(
                      $attr.type_("range"),
                      listPrepend(
                        $attr.min("0"),
                        listPrepend(
                          $attr.max("100"),
                          listPrepend(
                            $attr.step("1"),
                            listPrepend(
                              $attr.value($int.to_string(model.shape_slider)),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetShape(var0); },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                listPrepend(
                  $html.button(
                    listPrepend(
                      $event.on_click(Msg$ToggleGrow$const),
                      listPrepend(
                        $attr.attribute(
                          "title",
                          "Click shapes on the canvas to grow more of them",
                        ),
                        $List$Empty$const,
                      ),
                    ),
                    listPrepend($html.text("✚ Add"), $List$Empty$const),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          listPrepend(
            $html.label(
              $List$Empty$const,
              listPrepend(
                $html.text("speed "),
                listPrepend(
                  $html.input(
                    listPrepend(
                      $attr.attribute("data-test-id", "speed-slider"),
                      listPrepend(
                        $attr.type_("range"),
                        listPrepend(
                          $attr.min("-3"),
                          listPrepend(
                            $attr.max("3"),
                            listPrepend(
                              $attr.step("0.1"),
                              listPrepend(
                                $attr.value($float.to_string(model.speed)),
                                listPrepend(
                                  $event.on_input(
                                    (var0) => { return new SetSpeed(var0); },
                                  ),
                                  $List$Empty$const,
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $event.on_click(Msg$Restart$const),
                  $List$Empty$const,
                ),
                listPrepend($html.text("⟲ Restart"), $List$Empty$const),
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        view_controls(model),
        listPrepend(
          $element.element(
            "canvas",
            listPrepend(
              $attr.id("animation-canvas"),
              listPrepend($attr.class$("canvas"), $List$Empty$const),
            ),
            $List$Empty$const,
          ),
          listPrepend(
            $html.pre(
              listPrepend($attr.class$("output"), $List$Empty$const),
              listPrepend($html.text(model.output), $List$Empty$const),
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      394,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 12013,
        end: 12062,
        pattern_start: 12024,
        pattern_end: 12029
      }
    )
  }
  return undefined;
}
