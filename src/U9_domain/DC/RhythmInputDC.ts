import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';
import type { Beatmap } from '@/U9_domain/D3_game_types';
import { WasmAdapter } from '@/U9_domain/DC/core/WasmAdapter';
import { SqliteAdapter } from '@/U9_domain/DC/core/SqliteAdapter';

const rhythmCommandDriverUrl = new URL('../../U8_config/rhythm_command_driver.json', import.meta.url).href;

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
  private static m04OutputSink: ((out: M04Output) => void) | null = null;

  static setM04OutputSink(handler: ((out: M04Output) => void) | null): void {
    this.m04OutputSink = handler;
  }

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

  static isSqlOrchestrated(): boolean {
    try {
      const v = localStorage.getItem('dc_m04_sql_orch');
      if (v == null) return true;
      if (v === '0' || v === 'false') return false;
      return true;
    } catch {
      return true;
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

  static async dc_m04_initAndStart(beatmap: Beatmap, seed?: number, sessionId?: string): Promise<void> {
    const sid = String(sessionId ?? '').trim() || 'sess_m04';
    const traceId = `m04-sql-initstart-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);

    const sqlite = SqliteAdapter.getInstance();
    await sqlite.init();

    const { startCmdId } = await sqlite.transaction(async () => {
      sqlite.insertRhythmCommand({
        cmdType: 'M04_INIT',
        traceId,
        sessionId: sid,
        payload: { beatmap, seed: Number(seed ?? Date.now()) >>> 0 },
        status: 'PERSISTED',
      });
      const startCmdId = sqlite.insertRhythmCommand({
        cmdType: 'M04_START',
        traceId,
        sessionId: sid,
        payload: {},
        status: 'PERSISTED',
      });
      return { startCmdId };
    });

    await RhythmCommandDriver.processUntil(sid, startCmdId);
  }

  static async dc_m04_hit(inputTimeMs: number, sessionId?: string): Promise<M04Output | null> {
    const sid = String(sessionId ?? '').trim() || 'sess_m04';
    const traceId = `m04-sql-hit-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);

    const sqlite = SqliteAdapter.getInstance();
    await sqlite.init();

    const cmdId = await sqlite.transaction(async () => {
      return sqlite.insertRhythmCommand({
        cmdType: 'M04_HIT',
        traceId,
        sessionId: sid,
        payload: { inputTimeMs: Number(inputTimeMs ?? 0) | 0 },
        status: 'PERSISTED',
      });
    });

    const eff = await RhythmCommandDriver.processUntil(sid, cmdId);
    if (!eff || eff.kind !== 'M04_HIT') return null;
    return eff.result?.out ?? null;
  }
}

type RhythmCommandDriverConfig = {
  version: number;
  domain: string;
  sessionDefault: string;
  commands: Record<string, { handler: string }>;
};

type RhythmCommandEffect =
  | { kind: 'NONE'; traceId: string; cmdId: number; cmdType: string; sessionId: string }
  | {
    kind: 'M04_INIT';
    traceId: string;
    cmdId: number;
    cmdType: string;
    sessionId: string;
    payload: { seed: number; beatCount: number; lengthMs: number };
    result: { ok: boolean };
  }
  | { kind: 'M04_START'; traceId: string; cmdId: number; cmdType: string; sessionId: string; result: { ok: boolean } }
  | {
    kind: 'M04_HIT';
    traceId: string;
    cmdId: number;
    cmdType: string;
    sessionId: string;
    payload: { inputTimeMs: number };
    result: { out: M04Output | null };
  };

class RhythmCommandDriver {
  private static config: RhythmCommandDriverConfig | null = null;
  private static configPromise: Promise<RhythmCommandDriverConfig> | null = null;
  private static sessionLocks = new Map<string, Promise<void>>();

  private static async loadConfig(): Promise<RhythmCommandDriverConfig> {
    if (this.config) return this.config;
    if (this.configPromise) return this.configPromise;

    this.configPromise = (async () => {
      try {
        if (typeof fetch !== 'undefined') {
          const res = await fetch(rhythmCommandDriverUrl, { cache: 'no-cache' as any });
          if (res.ok) {
            const json = (await res.json()) as any;
            const cfg: RhythmCommandDriverConfig = {
              version: Number(json?.version ?? 1) | 0,
              domain: String(json?.domain ?? 'RHYTHM'),
              sessionDefault: String(json?.sessionDefault ?? 'sess_m04'),
              commands: (json?.commands ?? {}) as any,
            };
            this.config = cfg;
            return cfg;
          }
        }
      } catch { }

      const fallback: RhythmCommandDriverConfig = {
        version: 1,
        domain: 'RHYTHM',
        sessionDefault: 'sess_m04',
        commands: {
          M04_INIT: { handler: 'm04_init' },
          M04_START: { handler: 'm04_start' },
          M04_HIT: { handler: 'm04_hit' },
        },
      };
      this.config = fallback;
      return fallback;
    })();

    try {
      return await this.configPromise;
    } finally {
      this.configPromise = null;
    }
  }

  static async processUntil(sessionId: string, untilCmdId: number): Promise<RhythmCommandEffect | null> {
    const sid = String(sessionId ?? '').trim() || 'sess_m04';
    const prev = this.sessionLocks.get(sid) ?? Promise.resolve();
    let captured: RhythmCommandEffect | null = null;

    const next = prev.then(async () => {
      captured = await this.processInternal(sid, untilCmdId);
    });

    this.sessionLocks.set(
      sid,
      next.catch(() => { })
    );

    await next;
    return captured;
  }

  private static async processInternal(sessionId: string, untilCmdId: number | null): Promise<RhythmCommandEffect | null> {
    const cfg = await this.loadConfig();
    const sqlite = SqliteAdapter.getInstance();
    await sqlite.init();

    let focus: RhythmCommandEffect | null = null;
    for (;;) {
      const pending = sqlite.listPendingRhythmCommands(sessionId);
      if (!pending || pending.length === 0) break;

      for (const row of pending) {
        const eff = await this.executeOne(sessionId, cfg, row);
        if (untilCmdId != null && Number(row?.cmd_id ?? 0) === untilCmdId) {
          focus = eff;
          return focus;
        }
      }
    }

    return focus;
  }

  private static safeJsonParse(text: string | null): any | null {
    if (!text) return null;
    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  }

  private static async executeOne(
    sessionId: string,
    cfg: RhythmCommandDriverConfig,
    row: {
      cmd_id: number;
      cmd_type: string;
      trace_id: string | null;
      payload_json: string | null;
      status: string;
      wasm_result_json: string | null;
      error_text: string | null;
      effect_applied: number;
    }
  ): Promise<RhythmCommandEffect> {
    const cmdId = Number(row?.cmd_id ?? 0) | 0;
    const cmdType = String(row?.cmd_type ?? '');
    const traceId = row?.trace_id ? String(row.trace_id) : `m04-sql-${Date.now()}`;
    const handler = cfg.commands?.[cmdType]?.handler ?? '';
    const payload = this.safeJsonParse(row?.payload_json ?? null) ?? {};
    const parsed = this.safeJsonParse(row?.wasm_result_json ?? null);

    if ((row.status === 'COMMITTED' || row.status === 'REJECTED') && parsed) {
      const eff = await this.toEffectFromParsed({ traceId, cmdId, cmdType, sessionId, handler, payload, parsed });
      await this.applyEffect(eff);
      return eff;
    }

    try {
      const sqlite = SqliteAdapter.getInstance();
      const eff = await sqlite.transaction(async () => {
        sqlite.updateRhythmCommand(cmdId, { status: 'EXECUTING' });

        if (handler === 'm04_init') {
          const beatmap = payload?.beatmap as Beatmap;
          const seed = Number(payload?.seed ?? Date.now()) >>> 0;
          await RhythmInputDC.initBeatmap(beatmap, seed);
          sqlite.updateRhythmCommand(cmdId, { status: 'COMMITTED', wasmResult: { ok: true, seed } });
          return {
            kind: 'M04_INIT',
            traceId,
            cmdId,
            cmdType,
            sessionId,
            payload: {
              seed,
              beatCount: Number(beatmap?.hits?.length ?? 0) | 0,
              lengthMs: Number(beatmap?.length_ms ?? 0) | 0,
            },
            result: { ok: true },
          } as RhythmCommandEffect;
        }

        if (handler === 'm04_start') {
          RhythmInputDC.start();
          sqlite.updateRhythmCommand(cmdId, { status: 'COMMITTED', wasmResult: { ok: true } });
          return { kind: 'M04_START', traceId, cmdId, cmdType, sessionId, result: { ok: true } } as RhythmCommandEffect;
        }

        if (handler === 'm04_hit') {
          const t = Number(payload?.inputTimeMs ?? 0) | 0;
          const out = RhythmInputDC.hit(t);
          if (!out) {
            const rejected = { out: null, message: 'WASM_NOT_READY' };
            sqlite.updateRhythmCommand(cmdId, { status: 'REJECTED', wasmResult: rejected, errorText: null });
            return {
              kind: 'M04_HIT',
              traceId,
              cmdId,
              cmdType,
              sessionId,
              payload: { inputTimeMs: t },
              result: { out: null },
            } as RhythmCommandEffect;
          }
          sqlite.updateRhythmCommand(cmdId, { status: 'COMMITTED', wasmResult: { out } });
          return {
            kind: 'M04_HIT',
            traceId,
            cmdId,
            cmdType,
            sessionId,
            payload: { inputTimeMs: t },
            result: { out },
          } as RhythmCommandEffect;
        }

        sqlite.updateRhythmCommand(cmdId, { status: 'SKIPPED', wasmResult: { cmdType }, errorText: null });
        return { kind: 'NONE', traceId, cmdId, cmdType, sessionId } as RhythmCommandEffect;
      });

      await this.applyEffect(eff);
      return eff;
    } catch (e: any) {
      try {
        const sqlite = SqliteAdapter.getInstance();
        await sqlite.transaction(async () => {
          sqlite.updateRhythmCommand(cmdId, { status: 'FAILED', errorText: e?.message ? String(e.message) : String(e) });
        });
      } catch { }
      return { kind: 'NONE', traceId, cmdId, cmdType, sessionId } as RhythmCommandEffect;
    }
  }

  private static async toEffectFromParsed(payload: {
    traceId: string;
    cmdId: number;
    cmdType: string;
    sessionId: string;
    handler: string;
    payload: any;
    parsed: any;
  }): Promise<RhythmCommandEffect> {
    const { traceId, cmdId, cmdType, sessionId, handler, payload: cmdPayload, parsed } = payload;

    if (handler === 'm04_init') {
      const beatmap = cmdPayload?.beatmap as Beatmap;
      const seed = Number(cmdPayload?.seed ?? Date.now()) >>> 0;
      return {
        kind: 'M04_INIT',
        traceId,
        cmdId,
        cmdType,
        sessionId,
        payload: {
          seed,
          beatCount: Number(beatmap?.hits?.length ?? 0) | 0,
          lengthMs: Number(beatmap?.length_ms ?? 0) | 0,
        },
        result: { ok: Boolean(parsed?.ok ?? true) },
      } as RhythmCommandEffect;
    }

    if (handler === 'm04_start') {
      return { kind: 'M04_START', traceId, cmdId, cmdType, sessionId, result: { ok: Boolean(parsed?.ok ?? true) } } as RhythmCommandEffect;
    }

    if (handler === 'm04_hit') {
      const t = Number(cmdPayload?.inputTimeMs ?? 0) | 0;
      const out = parsed?.out ?? null;
      return {
        kind: 'M04_HIT',
        traceId,
        cmdId,
        cmdType,
        sessionId,
        payload: { inputTimeMs: t },
        result: { out },
      } as RhythmCommandEffect;
    }

    return { kind: 'NONE', traceId, cmdId, cmdType, sessionId } as RhythmCommandEffect;
  }

  private static async applyEffect(effect: RhythmCommandEffect): Promise<void> {
    if (!effect || effect.kind === 'NONE') return;

    TelemetryReporter.setTraceId(effect.traceId);

    const markApplied = async (): Promise<void> => {
      try {
        const sqlite = SqliteAdapter.getInstance();
        await sqlite.init();
        await sqlite.transaction(async () => {
          sqlite.markRhythmCommandEffectApplied(effect.cmdId, true);
        });
      } catch { }
    };

    if (effect.kind === 'M04_HIT') {
      const out = effect.result?.out ?? null;
      if (out) {
        try {
          this.m04OutputSink?.(out as M04Output);
        } catch { }
      }
      await markApplied();
      return;
    }

    if (effect.kind === 'M04_INIT' || effect.kind === 'M04_START') {
      await markApplied();
    }
  }
}
