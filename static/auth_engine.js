async function instantiate(module, imports = {}) {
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
      "console.log"(text) {
        // ~lib/bindings/dom/console.log(~lib/string/String) => void
        text = __liftString(text >>> 0);
        console.log(text);
      },
    }),
  };
  const { exports } = await WebAssembly.instantiate(module, adaptedImports);
  const memory = exports.memory || imports.env.memory;
  const adaptedExports = Object.setPrototypeOf({
    dc_auth_login(uid, tokenPtr) {
      // U9_domain/login/dc/wasm/assembly/auth/AuthFSM/dc_auth_login(u64, usize) => void
      uid = uid || 0n;
      exports.dc_auth_login(uid, tokenPtr);
    },
    get_session_uid() {
      // U9_domain/login/dc/wasm/assembly/auth/AuthFSM/get_session_uid() => u64
      return BigInt.asUintN(64, exports.get_session_uid());
    },
    AppState: (values => (
      // U9_domain/login/dc/wasm/assembly/auth/AuthProtocol/AppState
      values[values.None = exports["AppState.None"].valueOf()] = "None",
      values[values.S_Init = exports["AppState.S_Init"].valueOf()] = "S_Init",
      values[values.S_Logging = exports["AppState.S_Logging"].valueOf()] = "S_Logging",
      values[values.S_Ready = exports["AppState.S_Ready"].valueOf()] = "S_Ready",
      values
    ))({}),
    AuthErrorCode: (values => (
      // U9_domain/login/dc/wasm/assembly/auth/AuthProtocol/AuthErrorCode
      values[values.None = exports["AuthErrorCode.None"].valueOf()] = "None",
      values[values.TokenTooShort = exports["AuthErrorCode.TokenTooShort"].valueOf()] = "TokenTooShort",
      values[values.TokenInvalid = exports["AuthErrorCode.TokenInvalid"].valueOf()] = "TokenInvalid",
      values[values.SessionWriteFail = exports["AuthErrorCode.SessionWriteFail"].valueOf()] = "SessionWriteFail",
      values[values.Unknown = exports["AuthErrorCode.Unknown"].valueOf()] = "Unknown",
      values
    ))({}),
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
  exports.__start();
  return adaptedExports;
}
export const {
  memory,
  __new,
  __pin,
  __unpin,
  __collect,
  __rtti_base,
  initApp,
  dc_auth_login,
  dc_auth_logout,
  get_app_state,
  get_app_error,
  get_session_uid,
  reset_fsm,
  AppState,
  AuthErrorCode,
} = await (async url => instantiate(
  await (async () => {
    const isBrowserLike = typeof window !== "undefined" && typeof document !== "undefined";
    const isNodeOrBun = !isBrowserLike && typeof process != "undefined" && process.versions != null && (process.versions.node != null || process.versions.bun != null);
    if (isNodeOrBun) { return globalThis.WebAssembly.compile(await (await import("node:fs/promises")).readFile(url)); }
    else { return await globalThis.WebAssembly.compileStreaming(globalThis.fetch(url)); }
  })(), {
  }
))(new URL("auth_engine.wasm", import.meta.url));
