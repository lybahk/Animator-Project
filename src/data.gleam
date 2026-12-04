//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.

import gleam/list
import gleam/result
import gleam/string


/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil



/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String


const library_key = "animator-library"

const current_key = "animator-current"

// Control characters that never appear in code a person types. The library is
// stored as plain text (no escaping), so the code is saved exactly as typed.
const field_sep = "\u{1F}"

const record_sep = "\u{1E}"

fn clean(text: String) -> String {
  text
  |> string.replace(field_sep, "")
  |> string.replace(record_sep, "")
}

/// Save every drawing (name, source) under a single localStorage key.
pub fn save_library(library: List(#(String, String))) -> Nil {
  library
  |> list.map(fn(d) { clean(d.0) <> field_sep <> clean(d.1) })
  |> string.join(record_sep)
  |> storage_set(library_key, _)
}

/// The saved drawings, or Error(Nil) if nothing usable is saved.
pub fn load_library() -> Result(List(#(String, String)), Nil) {
  use text <- result.try(storage_get(library_key))
  let drawings =
    string.split(text, record_sep)
    |> list.filter_map(fn(record) { string.split_once(record, field_sep) })
  case drawings {
    [] -> Error(Nil)
    _ -> Ok(drawings)
  }
}

/// Remember the name of the drawing that is open.
pub fn save_current(name: String) -> Nil {
  storage_set(current_key, clean(name))
}

/// The name of the drawing that was open, if one was saved.
pub fn load_current() -> Result(String, Nil) {
  storage_get(current_key)
}