import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';
import { WasmAdapter } from '@/U9_domain/DC/core/WasmAdapter';

export type Mats = {
  ids: number[];
};

export type Prev = {
  lv: number;
  attr: number[];
  pow: number;
  exp: number;
};

export type Res = {
  pow: number;
  lv: number;
  attr: number[];
  exp: number;
  consumed: number;
};

type WasmCtx = {
  exports: any;
  memory: WebAssembly.Memory;
  simInPtr: number;
  simOutPtr: number;
  commitInPtr: number;
  commitOutPtr: number;
};

function clampU16(n: number): number {
  const v = Number(n) | 0;
  return ((v % 65536) + 65536) % 65536;
}

export class LevelUpInputDC {
  private static wasm: WasmCtx | null = null;
  private static initPromise: Promise<WasmCtx> | null = null;

  private static async getWasm(): Promise<WasmCtx> {
    if (this.wasm) return this.wasm;
    if (this.initPromise) return this.initPromise;

    this.initPromise = (async () => {
      const adapter = WasmAdapter.getInstance();
      await adapter.init();
      const exports = (adapter as any).exports;
      if (!exports || !exports.memory) throw new Error('[LevelUpInputDC] WASM not initialized');

      const memory = exports.memory as WebAssembly.Memory;
      const simInPtr = Number(exports.levelup_sim_get_input_ptr?.() ?? 0);
      const simOutPtr = Number(exports.levelup_sim_get_output_ptr?.() ?? 0);
      const commitInPtr = Number(exports.levelup_commit_get_input_ptr?.() ?? 0);
      const commitOutPtr = Number(exports.levelup_commit_get_output_ptr?.() ?? 0);
      if (!simInPtr || !simOutPtr || !commitInPtr || !commitOutPtr) {
        throw new Error('[LevelUpInputDC] Missing levelup shared memory exports');
      }

      this.wasm = { exports, memory, simInPtr, simOutPtr, commitInPtr, commitOutPtr };
      return this.wasm;
    })().finally(() => {
      this.initPromise = null;
    });

    return this.initPromise;
  }

  static async initChar(_key: string, init: { lv?: number; exp?: number; attr?: number[] } | null | undefined): Promise<void> {
    const traceId = `levelup-init-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);
    const { exports } = await this.getWasm();

    const lv = Math.max(1, Math.min(255, Number(init?.lv ?? 1) | 0));
    const exp = Math.max(0, Number(init?.exp ?? 0) | 0);
    const attr = Array.isArray(init?.attr) ? init!.attr.map((v) => Number(v) | 0).slice(0, 3) : [10, 10, 100];
    const a0 = Number(attr[0] ?? 0) | 0;
    const a1 = Number(attr[1] ?? 0) | 0;
    const a2 = Number(attr[2] ?? 0) | 0;

    exports.levelup_set_char_state?.(lv, exp, a0, a1, a2);

    void TelemetryReporter.report({
      type: 'CMD',
      name: 'dc_levelup_init',
      status: 'success',
      data: { lv, exp, a0, a1, a2 },
    });
  }

  static getCharState(_key: string): { lv: number; exp: number; attr: number[]; pow: number } {
    const ctx = this.wasm;
    if (!ctx) return { lv: 1, exp: 0, attr: [0, 0, 0], pow: 0 };
    const { exports } = ctx;
    const lv = Number(exports.levelup_get_lv?.() ?? 1) | 0;
    const exp = Number(exports.levelup_get_exp?.() ?? 0) | 0;
    const pow = Number(exports.levelup_get_pow?.() ?? 0) >>> 0;
    const a0 = Number(exports.levelup_get_attr?.(0) ?? 0) | 0;
    const a1 = Number(exports.levelup_get_attr?.(1) ?? 0) | 0;
    const a2 = Number(exports.levelup_get_attr?.(2) ?? 0) | 0;
    return { lv, exp, pow, attr: [a0, a1, a2] };
  }

  static dc_levelup_sim(_key: string, mats: Mats): Prev {
    const traceId = `levelup-sim-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);

    const ctx = this.wasm;
    if (!ctx) return this.getCharState('') as unknown as Prev;

    const { exports, memory, simInPtr, simOutPtr } = ctx;
    const ids = Array.isArray(mats?.ids) ? mats.ids : [];
    const len = Math.min(1024, ids.length);
    const viewIn = new DataView(memory.buffer, simInPtr, 2 + len * 2);
    viewIn.setUint16(0, len, true);
    for (let i = 0; i < len; i += 1) viewIn.setUint16(2 + i * 2, clampU16(ids[i]), true);

    exports.levelup_handle_sim?.();

    const viewOut = new DataView(memory.buffer, simOutPtr, 24);
    const lv = viewOut.getUint8(0);
    const exp = viewOut.getInt32(4, true);
    const pow = viewOut.getUint32(8, true);
    const a0 = viewOut.getInt32(12, true);
    const a1 = viewOut.getInt32(16, true);
    const a2 = viewOut.getInt32(20, true);

    void TelemetryReporter.report({
      type: 'CMD',
      name: 'dc_levelup_sim',
      status: 'success',
      data: { mats: len, lv, exp, pow },
    });

    return { lv, exp, pow, attr: [a0, a1, a2] };
  }

  static dc_levelup_commit(_key: string): Res | null {
    const traceId = `levelup-commit-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);

    const ctx = this.wasm;
    if (!ctx) return null;
    const { exports, memory, commitInPtr, commitOutPtr } = ctx;

    const fsm = Number(exports.levelup_get_fsm_state?.() ?? 0) | 0;
    if (fsm !== 1) {
      void TelemetryReporter.report({
        type: 'CMD',
        name: 'dc_levelup_commit',
        status: 'rejected',
        data: { ok: false, reason: 'NOT_IN_PREVIEW', fsm },
      });
      return null;
    }

    const viewIn = new DataView(memory.buffer, commitInPtr, 4);
    viewIn.setUint8(0, 1);
    exports.levelup_handle_commit?.();

    const viewOut = new DataView(memory.buffer, commitOutPtr, 24);
    const lv = viewOut.getUint8(0);
    const exp = viewOut.getInt32(4, true);
    const pow = viewOut.getUint32(8, true);
    const a0 = viewOut.getInt32(12, true);
    const a1 = viewOut.getInt32(16, true);
    const a2 = viewOut.getInt32(20, true);

    void TelemetryReporter.report({
      type: 'CMD',
      name: 'dc_levelup_commit',
      status: 'success',
      data: { ok: true, lv, exp, pow },
    });

    return { lv, exp, pow, attr: [a0, a1, a2], consumed: 0 };
  }

  static isInPreview(): boolean {
    const ctx = this.wasm;
    if (!ctx) return false;
    const fsm = Number(ctx.exports?.levelup_get_fsm_state?.() ?? 0) | 0;
    return fsm === 1;
  }
}
