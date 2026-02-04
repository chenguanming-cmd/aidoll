declare namespace __AdaptedExports {
  /** Exported memory */
  export const memory: WebAssembly.Memory;
  /**
   * U9_domain/DC/wasm/assembly/index/init
   */
  export function init(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/dispatch
   * @param triggerPtr `usize`
   * @param triggerLen `i32`
   */
  export function dispatch(triggerPtr: number, triggerLen: number): void;
  /**
   * U9_domain/DC/wasm/assembly/index/testTriggerPack5
   */
  export function testTriggerPack5(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/getCommandCount
   * @returns `i32`
   */
  export function getCommandCount(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/getCommandField
   * @param index `i32`
   * @param field `i32`
   * @returns `i32`
   */
  export function getCommandField(index: number, field: number): number;
  /**
   * U9_domain/DC/wasm/assembly/index/clearCommands
   */
  export function clearCommands(): void;
}
/** Instantiates the compiled WebAssembly module with the given imports. */
export declare function instantiate(module: WebAssembly.Module, imports: {
  env: unknown,
}): Promise<typeof __AdaptedExports>;
