export async function instantiate(module, imports = {}) {
  const adaptedImports = {
    env: Object.assign(Object.create(globalThis), imports.env || {}, {
      abort(message, fileName, lineNumber, columnNumber) {
        // ~lib/builtins/abort(~lib/string/String | null?, ~lib/string/String | null?, u32?, u32?) => void
        message = __liftString(message >>> 0);
        fileName = __liftString(fileName >>> 0);
        lineNumber = lineNumber >>> 0;
        columnNumber = columnNumber >>> 0;
        (() => {
          // @external.js
          throw Error(`${message} in ${fileName}:${lineNumber}:${columnNumber}`);
        })();
      },
    }),
  };
  const { exports } = await WebAssembly.instantiate(module, adaptedImports);
  const memory = exports.memory || imports.env.memory;
  const adaptedExports = Object.setPrototypeOf({
    getStringId() {
      // U9_domain/DC/wasm/assembly/index/getStringId() => u32
      return exports.getStringId() >>> 0;
    },
    registerPack(id, trigger) {
      // U9_domain/DC/wasm/assembly/index/registerPack(~lib/string/String, ~lib/string/String) => void
      id = __retain(__lowerString(id) || __notnull());
      trigger = __lowerString(trigger) || __notnull();
      try {
        exports.registerPack(id, trigger);
      } finally {
        __release(id);
      }
    },
    dispatch(trigger) {
      // U9_domain/DC/wasm/assembly/index/dispatch(~lib/string/String) => void
      trigger = __lowerString(trigger) || __notnull();
      exports.dispatch(trigger);
    },
    getCommandString(index) {
      // U9_domain/DC/wasm/assembly/index/getCommandString(i32) => ~lib/string/String
      return __liftString(exports.getCommandString(index) >>> 0);
    },
    setContextJson(json) {
      // U9_domain/DC/wasm/assembly/index/setContextJson(~lib/string/String) => void
      json = __lowerString(json) || __notnull();
      exports.setContextJson(json);
    },
    registerRoute(id, targetScriptId, packId) {
      // U9_domain/DC/wasm/assembly/index/registerRoute(~lib/string/String, ~lib/string/String, ~lib/string/String) => void
      id = __retain(__lowerString(id) || __notnull());
      targetScriptId = __retain(__lowerString(targetScriptId) || __notnull());
      packId = __lowerString(packId) || __notnull();
      try {
        exports.registerRoute(id, targetScriptId, packId);
      } finally {
        __release(id);
        __release(targetScriptId);
      }
    },
    dispatchBranch(choiceCode, nodePtr) {
      // U9_domain/DC/wasm/assembly/index/dispatchBranch(~lib/string/String, u32) => void
      choiceCode = __lowerString(choiceCode) || __notnull();
      exports.dispatchBranch(choiceCode, nodePtr);
    },
    getCommandsJson() {
      // U9_domain/DC/wasm/assembly/index/getCommandsJson() => ~lib/string/String
      return __liftString(exports.getCommandsJson() >>> 0);
    },
    story_get_input_ptr() {
      // U9_domain/DC/wasm/assembly/index/story_get_input_ptr() => usize
      return exports.story_get_input_ptr() >>> 0;
    },
    story_get_output_ptr() {
      // U9_domain/DC/wasm/assembly/index/story_get_output_ptr() => usize
      return exports.story_get_output_ptr() >>> 0;
    },
    interact_get_input_ptr() {
      // U9_domain/DC/wasm/assembly/index/interact_get_input_ptr() => usize
      return exports.interact_get_input_ptr() >>> 0;
    },
    interact_get_output_ptr() {
      // U9_domain/DC/wasm/assembly/index/interact_get_output_ptr() => usize
      return exports.interact_get_output_ptr() >>> 0;
    },
    chat_get_input_ptr() {
      // U9_domain/DC/wasm/assembly/index/chat_get_input_ptr() => usize
      return exports.chat_get_input_ptr() >>> 0;
    },
    chat_get_output_ptr() {
      // U9_domain/DC/wasm/assembly/index/chat_get_output_ptr() => usize
      return exports.chat_get_output_ptr() >>> 0;
    },
    levelup_sim_get_input_ptr() {
      // U9_domain/DC/wasm/assembly/index/levelup_sim_get_input_ptr() => usize
      return exports.levelup_sim_get_input_ptr() >>> 0;
    },
    levelup_sim_get_output_ptr() {
      // U9_domain/DC/wasm/assembly/index/levelup_sim_get_output_ptr() => usize
      return exports.levelup_sim_get_output_ptr() >>> 0;
    },
    levelup_commit_get_input_ptr() {
      // U9_domain/DC/wasm/assembly/index/levelup_commit_get_input_ptr() => usize
      return exports.levelup_commit_get_input_ptr() >>> 0;
    },
    levelup_commit_get_output_ptr() {
      // U9_domain/DC/wasm/assembly/index/levelup_commit_get_output_ptr() => usize
      return exports.levelup_commit_get_output_ptr() >>> 0;
    },
    levelup_get_pow() {
      // U9_domain/DC/wasm/assembly/index/levelup_get_pow() => u32
      return exports.levelup_get_pow() >>> 0;
    },
    skin_get_input_ptr() {
      // U9_domain/DC/wasm/assembly/index/skin_get_input_ptr() => usize
      return exports.skin_get_input_ptr() >>> 0;
    },
    skin_get_output_ptr() {
      // U9_domain/DC/wasm/assembly/index/skin_get_output_ptr() => usize
      return exports.skin_get_output_ptr() >>> 0;
    },
    m04_get_input_ptr() {
      // U9_domain/DC/wasm/assembly/index/m04_get_input_ptr() => usize
      return exports.m04_get_input_ptr() >>> 0;
    },
    m04_get_output_ptr() {
      // U9_domain/DC/wasm/assembly/index/m04_get_output_ptr() => usize
      return exports.m04_get_output_ptr() >>> 0;
    },
    GuiOpCode: (values => (
      // U9_domain/DC/wasm/assembly/index/GuiOpCode
      values[values.OP_BEGIN_FRAME = exports["GuiOpCode.OP_BEGIN_FRAME"].valueOf()] = "OP_BEGIN_FRAME",
      values[values.OP_END_FRAME = exports["GuiOpCode.OP_END_FRAME"].valueOf()] = "OP_END_FRAME",
      values[values.OP_SET_TRANSFORM = exports["GuiOpCode.OP_SET_TRANSFORM"].valueOf()] = "OP_SET_TRANSFORM",
      values[values.OP_DRAW_IMG = exports["GuiOpCode.OP_DRAW_IMG"].valueOf()] = "OP_DRAW_IMG",
      values[values.OP_DRAW_TEXT = exports["GuiOpCode.OP_DRAW_TEXT"].valueOf()] = "OP_DRAW_TEXT",
      values[values.OP_DRAW_RECT = exports["GuiOpCode.OP_DRAW_RECT"].valueOf()] = "OP_DRAW_RECT",
      values[values.OP_SET_TEXT_STYLE = exports["GuiOpCode.OP_SET_TEXT_STYLE"].valueOf()] = "OP_SET_TEXT_STYLE",
      values[values.OP_DRAW_ROUNDED_RECT = exports["GuiOpCode.OP_DRAW_ROUNDED_RECT"].valueOf()] = "OP_DRAW_ROUNDED_RECT",
      values[values.OP_DRAW_LINEAR_GRADIENT_RECT = exports["GuiOpCode.OP_DRAW_LINEAR_GRADIENT_RECT"].valueOf()] = "OP_DRAW_LINEAR_GRADIENT_RECT",
      values[values.OP_SET_GLOBAL_ALPHA = exports["GuiOpCode.OP_SET_GLOBAL_ALPHA"].valueOf()] = "OP_SET_GLOBAL_ALPHA",
      values[values.OP_SAVE = exports["GuiOpCode.OP_SAVE"].valueOf()] = "OP_SAVE",
      values[values.OP_RESTORE = exports["GuiOpCode.OP_RESTORE"].valueOf()] = "OP_RESTORE",
      values[values.OP_CLIP_RECT = exports["GuiOpCode.OP_CLIP_RECT"].valueOf()] = "OP_CLIP_RECT",
      values[values.OP_DRAW_ICON_TEXT_CENTERED = exports["GuiOpCode.OP_DRAW_ICON_TEXT_CENTERED"].valueOf()] = "OP_DRAW_ICON_TEXT_CENTERED",
      values[values.OP_DRAW_TEXT_CARET = exports["GuiOpCode.OP_DRAW_TEXT_CARET"].valueOf()] = "OP_DRAW_TEXT_CARET",
      values[values.OP_SET_SHADOW = exports["GuiOpCode.OP_SET_SHADOW"].valueOf()] = "OP_SET_SHADOW",
      values
    ))({}),
    gui_set_phone_text(text) {
      // U9_domain/DC/wasm/assembly/index/gui_set_phone_text(~lib/string/String) => void
      text = __lowerString(text) || __notnull();
      exports.gui_set_phone_text(text);
    },
    gui_set_code_text(text) {
      // U9_domain/DC/wasm/assembly/index/gui_set_code_text(~lib/string/String) => void
      text = __lowerString(text) || __notnull();
      exports.gui_set_code_text(text);
    },
    gui_set_phone_error(text) {
      // U9_domain/DC/wasm/assembly/index/gui_set_phone_error(~lib/string/String) => void
      text = __lowerString(text) || __notnull();
      exports.gui_set_phone_error(text);
    },
    gui_set_login_error(text) {
      // U9_domain/DC/wasm/assembly/index/gui_set_login_error(~lib/string/String) => void
      text = __lowerString(text) || __notnull();
      exports.gui_set_login_error(text);
    },
    gui_get_layout_ptr() {
      // U9_domain/DC/wasm/assembly/index/gui_get_layout_ptr() => usize
      return exports.gui_get_layout_ptr() >>> 0;
    },
    gui_get_cmd_buffer_ptr() {
      // U9_domain/DC/wasm/assembly/index/gui_get_cmd_buffer_ptr() => usize
      return exports.gui_get_cmd_buffer_ptr() >>> 0;
    },
    gui_get_str_pool_ptr() {
      // U9_domain/DC/wasm/assembly/index/gui_get_str_pool_ptr() => usize
      return exports.gui_get_str_pool_ptr() >>> 0;
    },
    gui_get_asset_registry_ptr() {
      // U9_domain/DC/wasm/assembly/index/gui_get_asset_registry_ptr() => usize
      return exports.gui_get_asset_registry_ptr() >>> 0;
    },
  }, exports);
  function __liftString(pointer) {
    if (!pointer) return null;
    const
      end = pointer + new Uint32Array(memory.buffer)[pointer - 4 >>> 2] >>> 1,
      memoryU16 = new Uint16Array(memory.buffer);
    let
      start = pointer >>> 1,
      string = "";
    while (end - start > 1024) string += String.fromCharCode(...memoryU16.subarray(start, start += 1024));
    return string + String.fromCharCode(...memoryU16.subarray(start, end));
  }
  function __lowerString(value) {
    if (value == null) return 0;
    const
      length = value.length,
      pointer = exports.__new(length << 1, 2) >>> 0,
      memoryU16 = new Uint16Array(memory.buffer);
    for (let i = 0; i < length; ++i) memoryU16[(pointer >>> 1) + i] = value.charCodeAt(i);
    return pointer;
  }
  const refcounts = new Map();
  function __retain(pointer) {
    if (pointer) {
      const refcount = refcounts.get(pointer);
      if (refcount) refcounts.set(pointer, refcount + 1);
      else refcounts.set(exports.__pin(pointer), 1);
    }
    return pointer;
  }
  function __release(pointer) {
    if (pointer) {
      const refcount = refcounts.get(pointer);
      if (refcount === 1) exports.__unpin(pointer), refcounts.delete(pointer);
      else if (refcount) refcounts.set(pointer, refcount - 1);
      else throw Error(`invalid refcount '${refcount}' for reference '${pointer}'`);
    }
  }
  function __notnull() {
    throw TypeError("value must not be null");
  }
  exports.__start();
  return adaptedExports;
}
