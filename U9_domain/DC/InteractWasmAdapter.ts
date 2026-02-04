import { WasmAdapter } from './core/WasmAdapter';

export class InteractWasmAdapter {
  private static instance: InteractWasmAdapter | null = null;
  private wasmAdapter: WasmAdapter;
  private memory: WebAssembly.Memory | null = null;
  private inputBufferPtr: number = 0;
  private outputBufferPtr: number = 0;

  private constructor() {
    this.wasmAdapter = WasmAdapter.getInstance();
  }

  static getInstance(): InteractWasmAdapter {
    if (!this.instance) this.instance = new InteractWasmAdapter();
    return this.instance;
  }

  async init(): Promise<void> {
    await this.wasmAdapter.init();
    const exports = (this.wasmAdapter as any).exports;
    if (!exports) throw new Error('[InteractWasmAdapter] WASM not initialized');

    this.memory = exports.memory;

    if (typeof exports.interact_get_input_ptr === 'function') {
      this.inputBufferPtr = exports.interact_get_input_ptr();
    }
    if (typeof exports.interact_get_output_ptr === 'function') {
      this.outputBufferPtr = exports.interact_get_output_ptr();
    }
  }

  isAvailable(): boolean {
    const exports = (this.wasmAdapter as any).exports;
    return Boolean(
      exports &&
      this.memory &&
      this.inputBufferPtr &&
      this.outputBufferPtr &&
      typeof exports.interact_handle_touch === 'function'
    );
  }

  writeTouchToInput(part: number, nowMs: number): void {
    if (!this.memory) throw new Error('[InteractWasmAdapter] Memory not initialized');
    const buffer = new DataView(this.memory.buffer);
    buffer.setUint8(this.inputBufferPtr + 0, part & 0xff);
    buffer.setInt32(this.inputBufferPtr + 4, nowMs | 0, true);
  }

  handleTouch(): void {
    const exports = (this.wasmAdapter as any).exports;
    if (!exports || typeof exports.interact_handle_touch !== 'function') return;
    exports.interact_handle_touch();
  }

  readReactFromOutput(): { ok: boolean; motion: number; voice: number; aff: number } {
    if (!this.memory) throw new Error('[InteractWasmAdapter] Memory not initialized');
    const buffer = new DataView(this.memory.buffer);
    const ok = buffer.getUint8(this.outputBufferPtr + 0) !== 0;
    const motion = buffer.getInt32(this.outputBufferPtr + 4, true);
    const voice = buffer.getInt32(this.outputBufferPtr + 8, true);
    const aff = buffer.getInt32(this.outputBufferPtr + 12, true);
    return { ok, motion, voice, aff };
  }
}

