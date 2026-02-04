import { useFactStore } from '@/U4_stores/S_Fact/FactStore';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';
import { WasmAdapter } from '@/U9_domain/DC/core/WasmAdapter';
import { SqliteAdapter } from '@/U9_domain/DC/core/SqliteAdapter';

export type Skin = {
  id: number;
};

export type SkinRes = {
  ok: boolean;
  skinId: number;
  reason?: 'OK' | 'NOT_OWNED' | 'LEVEL_LIMIT' | 'BUSY' | 'INVALID';
};

function clampU16(n: number): number {
  const v = Number(n) | 0;
  return ((v % 65536) + 65536) % 65536;
}

export class SkinInputDC {
  private static fsmState: 'Idle' | 'CheckOwn' = 'Idle';
  private static wasm:
    | { exports: any; memory: WebAssembly.Memory; inputPtr: number; outputPtr: number }
    | null = null;
  private static initPromise: Promise<void> | null = null;

  private static async ensureWasm(): Promise<{ exports: any; memory: WebAssembly.Memory; inputPtr: number; outputPtr: number }> {
    if (this.wasm) return this.wasm;
    if (this.initPromise) {
      await this.initPromise;
      if (!this.wasm) throw new Error('[SkinInputDC] WASM init failed');
      return this.wasm;
    }

    this.initPromise = (async () => {
      const adapter = WasmAdapter.getInstance();
      await adapter.init();
      const exports = (adapter as any).exports;
      if (!exports || !exports.memory) throw new Error('[SkinInputDC] WASM not initialized');
      const memory = exports.memory as WebAssembly.Memory;
      const inputPtr = Number(exports.skin_get_input_ptr?.() ?? 0);
      const outputPtr = Number(exports.skin_get_output_ptr?.() ?? 0);
      if (!inputPtr || !outputPtr) throw new Error('[SkinInputDC] Missing skin shared memory exports');
      this.wasm = { exports, memory, inputPtr, outputPtr };
    })().finally(() => {
      this.initPromise = null;
    });

    await this.initPromise;
    if (!this.wasm) throw new Error('[SkinInputDC] WASM init failed');
    return this.wasm;
  }

  static async dc_skin_switch(input: Skin & { key?: string }): Promise<SkinRes> {
    const traceId = `skin-switch-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);

    const skinId = clampU16(Number(input?.id ?? 0));
    if (skinId <= 0) {
      void TelemetryReporter.report({
        type: 'CMD',
        name: 'dc_skin_switch',
        status: 'rejected',
        data: { ok: false, reason: 'INVALID', skinId },
      });
      return { ok: false, skinId, reason: 'INVALID' };
    }

    if (this.fsmState !== 'Idle') {
      void TelemetryReporter.report({
        type: 'CMD',
        name: 'dc_skin_switch',
        status: 'warning',
        data: { ok: false, reason: 'BUSY', skinId },
      });
      return { ok: false, skinId, reason: 'BUSY' };
    }

    this.fsmState = 'CheckOwn';
    try {
      const key = String(input?.key ?? '').trim() || 'default-item';
      const sqlite = SqliteAdapter.getInstance();
      await sqlite.init();

      const char = sqlite.getStrategyCharState(key);
      const rule = sqlite.getStrategySkinRule(skinId);
      const playerLevel = Math.max(1, Number(char?.lv ?? 1) | 0);
      const owned = Number(rule?.unlocked ?? 0) === 1;
      const minLv = Math.max(1, Number(rule?.minLv ?? 1) | 0);

      const { exports, memory, inputPtr, outputPtr } = await this.ensureWasm();
      exports.skin_set_player_lv?.(playerLevel);
      exports.skin_set_unlock?.(skinId, owned ? 1 : 0);
      exports.skin_set_min_lv?.(skinId, minLv);

      const viewIn = new DataView(memory.buffer, inputPtr, 4);
      viewIn.setUint16(0, skinId, true);
      exports.skin_handle_switch?.();

      const viewOut = new DataView(memory.buffer, outputPtr, 4);
      const ok = viewOut.getUint8(0) === 1;
      const appliedId = viewOut.getUint16(2, true);

      if (!ok) {
        const reason: SkinRes['reason'] = !owned ? 'NOT_OWNED' : (playerLevel < minLv ? 'LEVEL_LIMIT' : 'INVALID');
        void TelemetryReporter.report({
          type: 'CMD',
          name: 'dc_skin_switch',
          status: 'blocked',
          data: { ok: false, reason, skinId, playerLevel, minLv, owned },
        });
        return { ok: false, skinId, reason };
      }

      sqlite.setStrategyActiveSkin(key, appliedId, traceId);

      try {
        const factStore = useFactStore();
        factStore.append({
          header: { traceId, timestamp: Date.now(), type: 'FACT' as const, domain: 'STRATEGY' },
          payload: { event: 'FACT_SKIN', key, skinId: appliedId, playerLevel, ts: Date.now() },
        } as any);
      } catch { }

      void TelemetryReporter.report({
        type: 'CMD',
        name: 'dc_skin_switch',
        status: 'success',
        data: { ok: true, skinId: appliedId, playerLevel },
      });

      return { ok: true, skinId: appliedId, reason: 'OK' };
    } finally {
      this.fsmState = 'Idle';
    }
  }
}
