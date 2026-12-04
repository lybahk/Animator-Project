//# sourceMappingURL=data.mjs.map
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import { Ok, Error, Empty as $Empty } from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

const record_sep = "\u{1E}";

const field_sep = "\u{1F}";

const library_key = "animator-library";

const current_key = "animator-current";

function clean(text) {
  let _pipe = text;
  let _pipe$1 = $string.replace(_pipe, field_sep, "");
  return $string.replace(_pipe$1, record_sep, "");
}

/**
 * Save every drawing (name, source) under a single localStorage key.
 */
export function save_library(library) {
  let _pipe = library;
  let _pipe$1 = $list.map(
    _pipe,
    (d) => { return (clean(d[0]) + field_sep) + clean(d[1]); },
  );
  let _pipe$2 = $string.join(_pipe$1, record_sep);
  return ((_capture) => { return storage_set(library_key, _capture); })(_pipe$2);
}

/**
 * The saved drawings, or Error(Nil) if nothing usable is saved.
 */
export function load_library() {
  return $result.try$(
    storage_get(library_key),
    (text) => {
      let _block;
      let _pipe = $string.split(text, record_sep);
      _block = $list.filter_map(
        _pipe,
        (record) => { return $string.split_once(record, field_sep); },
      );
      let drawings = _block;
      if (drawings instanceof $Empty) {
        return new Error(undefined);
      } else {
        return new Ok(drawings);
      }
    },
  );
}

/**
 * Remember the name of the drawing that is open.
 */
export function save_current(name) {
  return storage_set(current_key, clean(name));
}

/**
 * The name of the drawing that was open, if one was saved.
 */
export function load_current() {
  return storage_get(current_key);
}
