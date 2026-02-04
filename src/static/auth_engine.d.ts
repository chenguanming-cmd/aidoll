/** Exported memory */
export declare const memory: WebAssembly.Memory;
// Exported runtime interface
export declare function __new(size: number, id: number): number;
export declare function __pin(ptr: number): number;
export declare function __unpin(ptr: number): void;
export declare function __collect(): void;
export declare const __rtti_base: number;
/**
 * U9_domain/login/dc/wasm/assembly/auth/AuthFSM/initApp
 * @param dpi `f32`
 */
export declare function initApp(dpi: number): void;
/**
 * U9_domain/login/dc/wasm/assembly/auth/AuthFSM/dc_auth_login
 * @param uid `u64`
 * @param tokenPtr `usize`
 */
export declare function dc_auth_login(uid: bigint, tokenPtr: number): void;
/**
 * U9_domain/login/dc/wasm/assembly/auth/AuthFSM/dc_auth_logout
 */
export declare function dc_auth_logout(): void;
/**
 * U9_domain/login/dc/wasm/assembly/auth/AuthFSM/get_app_state
 * @returns `u8`
 */
export declare function get_app_state(): number;
/**
 * U9_domain/login/dc/wasm/assembly/auth/AuthFSM/get_app_error
 * @returns `u8`
 */
export declare function get_app_error(): number;
/**
 * U9_domain/login/dc/wasm/assembly/auth/AuthFSM/get_session_uid
 * @returns `u64`
 */
export declare function get_session_uid(): bigint;
/**
 * U9_domain/login/dc/wasm/assembly/auth/AuthFSM/reset_fsm
 */
export declare function reset_fsm(): void;
/** U9_domain/login/dc/wasm/assembly/auth/AuthProtocol/AppState */
export declare enum AppState {
  /** @type `i32` */
  None,
  /** @type `i32` */
  S_Init,
  /** @type `i32` */
  S_Logging,
  /** @type `i32` */
  S_Ready,
}
/** U9_domain/login/dc/wasm/assembly/auth/AuthProtocol/AuthErrorCode */
export declare enum AuthErrorCode {
  /** @type `i32` */
  None,
  /** @type `i32` */
  TokenTooShort,
  /** @type `i32` */
  TokenInvalid,
  /** @type `i32` */
  SessionWriteFail,
  /** @type `i32` */
  Unknown,
}
