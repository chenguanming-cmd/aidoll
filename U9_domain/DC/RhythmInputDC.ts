import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';
import type { Beatmap } from '@/U9_domain/D3_game_types';
import { WasmAdapter } from '@/U9_domain/DC/core/WasmAdapter';
import { SqliteAdapter } from '@/U9_domain/DC/core/SqliteAdapter';

type WasmCtx = {
  exports: any;
  memory: WebAssembly.Memory;
  inPtr: number;
  outPtr: number;
};

export type M04State = 'READY' | 'PLAYING' | 'PAUSED' | 'END';
export type M04Judge = 'NONE' | 'PERFECT' | 'GOOD' | 'MISS';

export type M04Output = {
  state: M04State;
  judge: M04Judge;
  score: number;
  combo: number;
  maxCombo: number;
  perfectCount: number;
  goodCount: number;
  missCount: number;
  timeMs: number;
  progressPermille: number;
  token: number;
  beatCount: number;
};

function toState(v: number): M04State {
  if (v === 1) return 'PLAYING';
  if (v === 2) return 'PAUSED';
  if (v === 3) return 'END';
  return 'READY';
}

function toJudge(v: number): M04Judge {
  if (v === 1) return 'PERFECT';
  if (v === 2) return 'GOOD';
  if (v === 3) return 'MISS';
  return 'NONE';
}

export class RhythmInputDC {
  private static wasm: WasmCtx | null = null;
  private static initPromise: Promise<WasmCtx> | null = null;
  private static initialized = false;
  private static meta: { seed: number; lengthMs: number; beatCount: number } | null = null;
  private static submittedToken: number = 0;
  private static lastState: M04State | null = null;
  private static lastEndToken: number = 0;

  private static async getWasm(): Promise<WasmCtx> {
    if (this.wasm) return this.wasm;
    if (this.initPromise) return this.initPromise;

    this.initPromise = (async () => {
      const adapter = WasmAdapter.getInstance();
      await adapter.init();
      const exports = (adapter as any).exports;
      if (!exports || !exports.memory) throw new Error('[RhythmInputDC] WASM not initialized');
      const memory = exports.memory as WebAssembly.Memory;
      const inPtr = Number(exports.m04_get_input_ptr?.() ?? 0);
      const outPtr = Number(exports.m04_get_output_ptr?.() ?? 0);
      if (!inPtr || !outPtr) throw new Error('[RhythmInputDC] Missing m04 shared memory exports');
      this.wasm = { exports, memory, inPtr, outPtr };
      return this.wasm;
    })().finally(() => {
      this.initPromise = null;
    });

    return this.initPromise;
  }

  static async initBeatmap(beatmap: Beatmap, seed?: number): Promise<void> {
    const traceId = `m04-init-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);

    const ctx = await this.getWasm();
    const { exports, memory, inPtr } = ctx;

    const lengthMs = Math.max(1, Number(beatmap?.length_ms ?? 1) | 0) >>> 0;
    const hits = Array.isArray(beatmap?.hits) ? beatmap.hits : [];
    const count = Math.min(8192, hits.length) | 0;
    const s = (Number(seed ?? Date.now()) >>> 0) || 1;

    const viewIn = new DataView(memory.buffer, inPtr, 12 + count * 4);
    viewIn.setUint32(0, lengthMs, true);
    viewIn.setUint32(4, s, true);
    viewIn.setUint16(8, count, true);
    viewIn.setUint16(10, 0, true);
    for (let i = 0; i < count; i += 1) {
      viewIn.setUint32(12 + i * 4, Number(hits[i]?.time_ms ?? 0) >>> 0, true);
    }

    exports.m04_init?.();
    this.initialized = true;
    this.meta = { seed: s >>> 0, lengthMs, beatCount: count };
    this.submittedToken = 0;
    this.lastState = null;
    this.lastEndToken = 0;

    void TelemetryReporter.report({
      type: 'CMD',
      name: 'dc_m04_init',
      status: 'success',
      data: { lengthMs, count, seed: s },
    });
  }

  static reset(): void {
    const ctx = this.wasm;
    if (!ctx) return;
    ctx.exports.m04_reset?.();
    this.initialized = false;
    this.meta = null;
    this.submittedToken = 0;
    this.lastState = null;
    this.lastEndToken = 0;
  }

  private static isSqlEnabled(): boolean {
    try {
      const v = localStorage.getItem('dc_m04_sql');
      return v === '1' || v === 'true';
    } catch {
      return false;
    }
  }

  static async submitIfEnded(out: M04Output): Promise<void> {
    if (!out || out.state !== 'END') return;
    if (!this.isSqlEnabled()) return;
    if (!this.meta) return;
    const token = Number(out.token ?? 0) >>> 0;
    if (token !== 0 && this.submittedToken === token) return;

    const traceId = `m04-submit-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);

    try {
      const sqlite = SqliteAdapter.getInstance();
      await sqlite.init();

      const reward = sqlite.resolveRhythmReward(out.score);
      sqlite.writeRhythmRun({
        traceId,
        seed: this.meta.seed,
        lengthMs: this.meta.lengthMs,
        beatCount: this.meta.beatCount,
        score: out.score,
        combo: out.combo,
        maxCombo: out.maxCombo,
        perfectCount: out.perfectCount,
        goodCount: out.goodCount,
        missCount: out.missCount,
        timeMs: out.timeMs,
        token,
        grade: reward.grade,
        rewardVoucher: reward.rewardVoucher,
      });
      sqlite.logTrace(
        'M04_SUBMIT',
        { score: out.score, combo: out.combo, maxCombo: out.maxCombo, token, beatCount: this.meta.beatCount },
        reward.ruleId,
        'score->rhythm_rules',
        reward
      );

      this.submittedToken = token;
      void TelemetryReporter.report({
        type: 'CMD',
        name: 'dc_m04_submit',
        status: 'success',
        data: { grade: reward.grade, rewardVoucher: reward.rewardVoucher, score: out.score, token },
      });
    } catch (e: any) {
      void TelemetryReporter.report({
        type: 'CMD',
        name: 'dc_m04_submit',
        status: 'failed',
        data: { message: e?.message ? String(e.message) : String(e) },
      });
    }
  }

  static start(): void {
    const ctx = this.wasm;
    if (!ctx || !this.initialized) return;
    ctx.exports.m04_start?.();
    void TelemetryReporter.report({
      type: 'CMD',
      name: 'dc_m04_start',
      status: 'success',
      data: { ok: true },
    });
  }

  static pause(): void {
    const ctx = this.wasm;
    if (!ctx || !this.initialized) return;
    ctx.exports.m04_pause?.();
    void TelemetryReporter.report({
      type: 'CMD',
      name: 'dc_m04_pause',
      status: 'success',
      data: { ok: true },
    });
  }

  static resume(): void {
    const ctx = this.wasm;
    if (!ctx || !this.initialized) return;
    ctx.exports.m04_resume?.();
    void TelemetryReporter.report({
      type: 'CMD',
      name: 'dc_m04_resume',
      status: 'success',
      data: { ok: true },
    });
  }

  static tick(nowMs: number): M04Output | null {
    const ctx = this.wasm;
    if (!ctx || !this.initialized) return null;
    const { exports, memory, inPtr, outPtr } = ctx;

    const t = Math.max(0, Number(nowMs) | 0) >>> 0;
    const viewIn = new DataView(memory.buffer, inPtr, 8);
    viewIn.setUint32(0, t, true);
    viewIn.setUint32(4, 0, true);
    exports.m04_tick?.();
    const out = this.readOutput(memory, outPtr);

    if (this.lastState !== out.state) {
      void TelemetryReporter.report({
        type: 'EVT',
        name: 'dc_m04_state',
        status: 'success',
        data: {
          from: this.lastState,
          to: out.state,
          timeMs: out.timeMs,
          progressPermille: out.progressPermille,
          score: out.score,
          combo: out.combo,
        },
      });
      this.lastState = out.state;
    }

    if (out.state === 'END') {
      const token = Number(out.token ?? 0) >>> 0;
      if (token === 0 || this.lastEndToken !== token) {
        this.lastEndToken = token;
        void TelemetryReporter.report({
          type: 'EVT',
          name: 'dc_m04_end',
          status: 'success',
          data: {
            token,
            score: out.score,
            combo: out.combo,
            maxCombo: out.maxCombo,
            perfectCount: out.perfectCount,
            goodCount: out.goodCount,
            missCount: out.missCount,
            timeMs: out.timeMs,
          },
        });
      }
    }

    return out;
  }

  static hit(inputTimeMs: number): M04Output | null {
    const traceId = `m04-hit-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);

    const ctx = this.wasm;
    if (!ctx || !this.initialized) return null;
    const { exports, memory, inPtr, outPtr } = ctx;

    const t = Math.max(0, Number(inputTimeMs) | 0) >>> 0;
    const viewIn = new DataView(memory.buffer, inPtr, 8);
    viewIn.setUint32(0, t, true);
    viewIn.setUint32(4, 0, true);
    exports.m04_input_hit?.();

    const out = this.readOutput(memory, outPtr);
    void TelemetryReporter.report({
      type: 'CMD',
      name: 'dc_m04_hit',
      status: 'success',
      data: { t, judge: out.judge, score: out.score, combo: out.combo },
    });
    return out;
  }

  static getState(): M04State {
    const ctx = this.wasm;
    if (!ctx || !this.initialized) return 'READY';
    const v = Number(ctx.exports.m04_get_fsm_state?.() ?? 0) | 0;
    return toState(v);
  }

  private static readOutput(memory: WebAssembly.Memory, outPtr: number): M04Output {
    const viewOut = new DataView(memory.buffer, outPtr, 48);
    const state = toState(viewOut.getInt32(0, true));
    const judge = toJudge(viewOut.getInt32(4, true));
    const score = viewOut.getInt32(8, true);
    const combo = viewOut.getInt32(12, true);
    const maxCombo = viewOut.getInt32(16, true);
    const perfectCount = viewOut.getInt32(20, true);
    const goodCount = viewOut.getInt32(24, true);
    const missCount = viewOut.getInt32(28, true);
    const timeMs = viewOut.getUint32(32, true);
    const progressPermille = viewOut.getUint32(36, true);
    const token = viewOut.getUint32(40, true);
    const beatCount = viewOut.getUint32(44, true);

    return {
      state,
      judge,
      score,
      combo,
      maxCombo,
      perfectCount,
      goodCount,
      missCount,
      timeMs,
      progressPermille,
      token,
      beatCount,
    };
  }
}
