import { WasmAdapter } from '../core/WasmAdapter';

type ChatStreamOutput = {
  ok: boolean;
  done: boolean;
  state: number;
  chunk: string;
  pos: number;
  total: number;
};

export class ChatWasmAdapter {
  private static instance: ChatWasmAdapter | null = null;
  private wasmAdapter: WasmAdapter;
  private memory: WebAssembly.Memory | null = null;
  private inputBufferPtr = 0;
  private outputBufferPtr = 0;
  private hasStringRuntime = false;

  private constructor() {
    this.wasmAdapter = WasmAdapter.getInstance();
  }

  static getInstance(): ChatWasmAdapter {
    if (!this.instance) this.instance = new ChatWasmAdapter();
    return this.instance;
  }

  async init(): Promise<void> {
    await this.wasmAdapter.init();

    const exports = (this.wasmAdapter as any).exports;
    if (!exports) throw new Error('[ChatWasmAdapter] WASM not initialized');

    this.memory = exports.memory;
    this.hasStringRuntime = typeof exports.__newString === 'function' && typeof exports.__getString === 'function';

    if (typeof exports.chat_get_input_ptr === 'function') this.inputBufferPtr = exports.chat_get_input_ptr();
    if (typeof exports.chat_get_output_ptr === 'function') this.outputBufferPtr = exports.chat_get_output_ptr();

    if (!this.memory || !this.inputBufferPtr || !this.outputBufferPtr) {
      throw new Error('[ChatWasmAdapter] Missing chat shared memory exports');
    }
  }

  selectChar(characterId: string): { ok: boolean; state: number } {
    const exports = (this.wasmAdapter as any).exports;
    if (!this.memory) throw new Error('[ChatWasmAdapter] Memory not initialized');
    if (!exports?.chat_handle_select_char) throw new Error('[ChatWasmAdapter] chat_handle_select_char not exported');

    const charPtr = this.allocateString(characterId);
    const view = new DataView(this.memory.buffer);
    view.setUint8(this.inputBufferPtr + 0, 1);
    view.setUint32(this.inputBufferPtr + 4, charPtr >>> 0, true);
    view.setUint32(this.inputBufferPtr + 8, 0, true);
    view.setInt32(this.inputBufferPtr + 12, 0, true);

    exports.chat_handle_select_char();

    const out = this.readStreamOutput();
    return { ok: out.ok, state: out.state };
  }

  send(text: string): { ok: boolean; state: number; pos: number; total: number } {
    const exports = (this.wasmAdapter as any).exports;
    if (!this.memory) throw new Error('[ChatWasmAdapter] Memory not initialized');
    if (!exports?.chat_handle_send) throw new Error('[ChatWasmAdapter] chat_handle_send not exported');

    const textPtr = this.allocateString(text);
    const view = new DataView(this.memory.buffer);
    view.setUint8(this.inputBufferPtr + 0, 2);
    view.setUint32(this.inputBufferPtr + 4, 0, true);
    view.setUint32(this.inputBufferPtr + 8, textPtr >>> 0, true);
    view.setInt32(this.inputBufferPtr + 12, 0, true);

    exports.chat_handle_send();

    const out = this.readStreamOutput();
    return { ok: out.ok, state: out.state, pos: out.pos, total: out.total };
  }

  sendWithReply(userText: string, replyText: string): { ok: boolean; state: number; pos: number; total: number } {
    const exports = (this.wasmAdapter as any).exports;
    if (!this.memory) throw new Error('[ChatWasmAdapter] Memory not initialized');

    if (!exports?.chat_handle_send_with_reply) {
      return this.send(userText);
    }

    const userTextPtr = this.allocateString(userText);
    const replyTextPtr = this.allocateString(replyText);
    const view = new DataView(this.memory.buffer);
    view.setUint8(this.inputBufferPtr + 0, 4);
    view.setUint32(this.inputBufferPtr + 4, userTextPtr >>> 0, true);
    view.setUint32(this.inputBufferPtr + 8, replyTextPtr >>> 0, true);
    view.setInt32(this.inputBufferPtr + 12, 0, true);

    exports.chat_handle_send_with_reply();

    const out = this.readStreamOutput();
    return { ok: out.ok, state: out.state, pos: out.pos, total: out.total };
  }

  streamStep(maxChars: number): ChatStreamOutput {
    const exports = (this.wasmAdapter as any).exports;
    if (!this.memory) throw new Error('[ChatWasmAdapter] Memory not initialized');
    if (!exports?.chat_handle_stream_step) throw new Error('[ChatWasmAdapter] chat_handle_stream_step not exported');

    const view = new DataView(this.memory.buffer);
    view.setUint8(this.inputBufferPtr + 0, 3);
    view.setUint32(this.inputBufferPtr + 4, 0, true);
    view.setUint32(this.inputBufferPtr + 8, 0, true);
    view.setInt32(this.inputBufferPtr + 12, maxChars | 0, true);

    exports.chat_handle_stream_step();
    return this.readStreamOutput();
  }

  clearBuffers(): void {
    const exports = (this.wasmAdapter as any).exports;
    if (exports?.chat_clear_buffers) exports.chat_clear_buffers();
  }

  private readStreamOutput(): ChatStreamOutput {
    const exports = (this.wasmAdapter as any).exports;
    if (!this.memory) throw new Error('[ChatWasmAdapter] Memory not initialized');
    if (!exports) throw new Error('[ChatWasmAdapter] Exports not available');

    const view = new DataView(this.memory.buffer);
    const ok = view.getUint8(this.outputBufferPtr + 0) !== 0;
    const done = view.getUint8(this.outputBufferPtr + 1) !== 0;
    const state = view.getInt32(this.outputBufferPtr + 4, true);
    const chunkPtr = view.getUint32(this.outputBufferPtr + 8, true);
    const pos = view.getInt32(this.outputBufferPtr + 12, true);
    const total = view.getInt32(this.outputBufferPtr + 16, true);
    const chunk = chunkPtr ? this.readString(chunkPtr) : '';

    return { ok, done, state, chunk, pos, total };
  }

  private allocateString(str: string): number {
    const exports = (this.wasmAdapter as any).exports;
    if (!exports) return 0;

    if (this.hasStringRuntime && exports.__newString) {
      return exports.__newString(str);
    }

    if (exports.__new && typeof exports.getStringId === 'function' && exports.memory) {
      const stringId = exports.getStringId();
      const ptr = exports.__new(str.length << 1, stringId);
      const view = new Uint16Array(exports.memory.buffer, ptr, str.length);
      for (let i = 0; i < str.length; i++) view[i] = str.charCodeAt(i);
      return ptr;
    }

    return 0;
  }

  private readString(ptr: number): string {
    const exports = (this.wasmAdapter as any).exports;
    if (!exports || !ptr) return '';

    if (this.hasStringRuntime && exports.__getString) {
      return exports.__getString(ptr);
    }

    if (exports.memory) {
      const view = new DataView(exports.memory.buffer);
      const byteLength = view.getUint32(ptr - 4, true);
      const charLength = byteLength >> 1;
      const chars = new Uint16Array(exports.memory.buffer, ptr, charLength);
      return String.fromCharCode(...chars);
    }

    return '';
  }
}

