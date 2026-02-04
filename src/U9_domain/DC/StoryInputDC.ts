import { useFactStore } from '@/U4_stores/S_Fact/FactStore';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';
import { useS104_UIStateStore } from '@/U4_stores/S_104/S_104_uiState';
import { useS3_1Store } from '@/U4_stores/S_104/S_3_1';
import { useStorySnapshotStore } from '@/U4_stores/S_Snapshot/StorySnapshotStore';
import { SqliteAdapter } from './core/SqliteAdapter';
import { useVoucherStore } from '@/U4_stores/S_Voucher/VoucherStore';

const storyCommandDriverUrl = new URL('../../U8_config/story_command_driver.json', import.meta.url).href;

type StoryCommandDriverConfig = {
    version: number;
    domain: string;
    sessionDefault: string;
    commands: Record<string, { handler: string }>;
};

type StoryCommandEffect =
    | { kind: 'NONE'; traceId: string; cmdId: number; cmdType: string; sessionId: string }
    | {
        kind: 'STORY_CHOOSE';
        traceId: string;
        cmdId: number;
        cmdType: string;
        sessionId: string;
        payload: { choiceIdx: number; optionId: string; requiredAttr: number; targetScriptId?: string };
        result: { success: boolean; bonus: number[]; targetScriptId?: string; message?: string };
    }
    | {
        kind: 'STORY_PAY_CONFIRM';
        traceId: string;
        cmdId: number;
        cmdType: string;
        sessionId: string;
        payload: { cost: number };
        result: { ok: boolean; bal: number; message?: string };
    }
    | {
        kind: 'STORY_CHAPTER_SELECT';
        traceId: string;
        cmdId: number;
        cmdType: string;
        sessionId: string;
        payload: { chapterId: string };
        result: { ok: boolean; message?: string };
    }
    | {
        kind: 'STORY_NEXT';
        traceId: string;
        cmdId: number;
        cmdType: string;
        sessionId: string;
        payload: { stepId: number };
        result: { ok: boolean };
    };

class StoryCommandDriver {
    private static config: StoryCommandDriverConfig | null = null;
    private static configPromise: Promise<StoryCommandDriverConfig> | null = null;
    private static sessionLocks = new Map<string, Promise<void>>();

    private static async loadConfig(): Promise<StoryCommandDriverConfig> {
        if (this.config) return this.config;
        if (this.configPromise) return this.configPromise;

        this.configPromise = (async () => {
            try {
                if (typeof fetch !== 'undefined') {
                    const res = await fetch(storyCommandDriverUrl, { cache: 'no-cache' as any });
                    if (res.ok) {
                        const json = (await res.json()) as any;
                        const cfg: StoryCommandDriverConfig = {
                            version: Number(json?.version ?? 1) | 0,
                            domain: String(json?.domain ?? 'STORY'),
                            sessionDefault: String(json?.sessionDefault ?? 'sess_01'),
                            commands: (json?.commands ?? {}) as any,
                        };
                        this.config = cfg;
                        return cfg;
                    }
                }
            } catch { }

            const fallback: StoryCommandDriverConfig = {
                version: 1,
                domain: 'STORY',
                sessionDefault: 'sess_01',
                commands: {
                    STORY_CHOOSE: { handler: 'story_choose' },
                    STORY_PAY_CONFIRM: { handler: 'story_pay_confirm' },
                    STORY_CHAPTER_SELECT: { handler: 'story_chapter_select' },
                    STORY_NEXT: { handler: 'story_next' },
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

    static async processUntil(sessionId: string, untilCmdId: number): Promise<StoryCommandEffect | null> {
        const sid = String(sessionId ?? '').trim() || 'sess_01';
        const prev = this.sessionLocks.get(sid) ?? Promise.resolve();
        let captured: StoryCommandEffect | null = null;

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

    static async processAll(sessionId: string): Promise<void> {
        const sid = String(sessionId ?? '').trim() || 'sess_01';
        const prev = this.sessionLocks.get(sid) ?? Promise.resolve();
        const next = prev.then(async () => {
            await this.processInternal(sid, null);
        });
        this.sessionLocks.set(
            sid,
            next.catch(() => { })
        );
        await next;
    }

    private static async processInternal(sessionId: string, untilCmdId: number | null): Promise<StoryCommandEffect | null> {
        const cfg = await this.loadConfig();
        const sqlite = SqliteAdapter.getInstance();
        await sqlite.init();

        let focus: StoryCommandEffect | null = null;
        for (;;) {
            const pending = sqlite.listPendingStoryCommands(sessionId);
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

    private static async executeOne(
        sessionId: string,
        cfg: StoryCommandDriverConfig,
        row: {
            cmd_id: number;
            cmd_type: string;
            trace_id: string | null;
            payload_json: string | null;
            status: string;
            wasm_result_json: string | null;
            effect_applied: number;
        }
    ): Promise<StoryCommandEffect> {
        const cmdId = Number(row?.cmd_id ?? 0) | 0;
        const cmdType = String(row?.cmd_type ?? '');
        const traceId = row?.trace_id ? String(row.trace_id) : `replay-${cmdId}-${Date.now()}`;
        const handler = cfg?.commands?.[cmdType]?.handler ? String(cfg.commands[cmdType].handler) : '';

        let payload: any = {};
        try {
            payload = row?.payload_json ? JSON.parse(String(row.payload_json)) : {};
        } catch {
            payload = {};
        }

        const existingStatus = String(row?.status ?? '');
        const existingWasmResultJson = row?.wasm_result_json != null ? String(row.wasm_result_json) : '';
        if (
            (existingStatus === 'COMMITTED' || existingStatus === 'REJECTED') &&
            existingWasmResultJson &&
            handler
        ) {
            let parsed: any = null;
            try {
                parsed = JSON.parse(existingWasmResultJson);
            } catch {
                parsed = null;
            }

            if (handler === 'story_choose') {
                const choiceIdx = Number(payload?.choiceIdx ?? 0) | 0;
                const optionId = String(payload?.optionId ?? '');
                const requiredAttr = Number(payload?.requiredAttr ?? 0) | 0;
                const targetScriptId = payload?.targetScriptId ? String(payload.targetScriptId) : undefined;
                const r = parsed ?? { success: false, bonus: [], targetScriptId: undefined, message: 'UNKNOWN' };
                await this.applyEffect({
                    kind: 'STORY_CHOOSE',
                    traceId,
                    cmdId,
                    cmdType,
                    sessionId,
                    payload: { choiceIdx, optionId, requiredAttr, targetScriptId },
                    result: r,
                } as StoryCommandEffect);
                return {
                    kind: 'STORY_CHOOSE',
                    traceId,
                    cmdId,
                    cmdType,
                    sessionId,
                    payload: { choiceIdx, optionId, requiredAttr, targetScriptId },
                    result: r,
                } as StoryCommandEffect;
            }

            if (handler === 'story_pay_confirm') {
                const cost = Number(payload?.cost ?? 0) | 0;
                const r = parsed ?? { ok: false, bal: 0, message: 'UNKNOWN' };
                await this.applyEffect({
                    kind: 'STORY_PAY_CONFIRM',
                    traceId,
                    cmdId,
                    cmdType,
                    sessionId,
                    payload: { cost },
                    result: r,
                } as StoryCommandEffect);
                return {
                    kind: 'STORY_PAY_CONFIRM',
                    traceId,
                    cmdId,
                    cmdType,
                    sessionId,
                    payload: { cost },
                    result: r,
                } as StoryCommandEffect;
            }

            if (handler === 'story_chapter_select') {
                const chapterId = String(payload?.chapterId ?? '');
                const r = parsed ?? { ok: false, message: 'UNKNOWN' };
                await this.applyEffect({
                    kind: 'STORY_CHAPTER_SELECT',
                    traceId,
                    cmdId,
                    cmdType,
                    sessionId,
                    payload: { chapterId },
                    result: r,
                } as StoryCommandEffect);
                return {
                    kind: 'STORY_CHAPTER_SELECT',
                    traceId,
                    cmdId,
                    cmdType,
                    sessionId,
                    payload: { chapterId },
                    result: r,
                } as StoryCommandEffect;
            }

            if (handler === 'story_next') {
                const stepId = Number(payload?.stepId ?? 0) | 0;
                const r = parsed ?? { ok: true };
                await this.applyEffect({
                    kind: 'STORY_NEXT',
                    traceId,
                    cmdId,
                    cmdType,
                    sessionId,
                    payload: { stepId },
                    result: r,
                } as StoryCommandEffect);
                return {
                    kind: 'STORY_NEXT',
                    traceId,
                    cmdId,
                    cmdType,
                    sessionId,
                    payload: { stepId },
                    result: r,
                } as StoryCommandEffect;
            }
        }

        try {
            const sqlite = SqliteAdapter.getInstance();
            const effect = await sqlite.transaction(async () => {
                sqlite.updateStoryCommand(cmdId, { status: 'EXECUTING' });

                if (handler === 'story_choose') {
                    const choiceIdx = Number(payload?.choiceIdx ?? 0) | 0;
                    const optionId = String(payload?.optionId ?? '');
                    const requiredAttr = Number(payload?.requiredAttr ?? 0) | 0;

                    let targetScriptId: string | undefined = payload?.targetScriptId ? String(payload.targetScriptId) : undefined;
                    if (!targetScriptId) {
                        try {
                            const beatDispatchMap = (await import('@/U8_config/T03_BeatDispatchMap')).default as any;
                            const route = beatDispatchMap ? beatDispatchMap[optionId] : null;
                            if (route && typeof route.target_script_id === 'string' && route.target_script_id.trim()) {
                                targetScriptId = route.target_script_id;
                            }
                        } catch { }
                    }

                    if (!targetScriptId) {
                        const rejected = { success: false, bonus: [], targetScriptId: undefined, message: '未找到分支映射' };
                        sqlite.updateStoryCommand(cmdId, { status: 'REJECTED', wasmResult: rejected, errorText: null });
                        sqlite.upsertStoryState({ sessionId, lastCmdId: cmdId });
                        return {
                            kind: 'STORY_CHOOSE',
                            traceId,
                            cmdId,
                            cmdType,
                            sessionId,
                            payload: { choiceIdx, optionId, requiredAttr },
                            result: rejected,
                        } as StoryCommandEffect;
                    }

                    const { StorySerializer } = await import('./StorySerializer');
                    const r = await StorySerializer.serializeChoice(choiceIdx, optionId, requiredAttr, targetScriptId, { traceId, emitVoucher: false });

                    const { StoryWasmAdapter } = await import('./StoryWasmAdapter');
                    const wasmAdapter = StoryWasmAdapter.getInstance();
                    await wasmAdapter.init();

                    sqlite.upsertStoryState({
                        sessionId,
                        currentScript: r.success ? targetScriptId ?? null : null,
                        fsmState: wasmAdapter.getFSMState(),
                        playerAttr: wasmAdapter.getPlayerAttribute(),
                        playerGold: wasmAdapter.getPlayerGold(),
                        lastCmdId: cmdId,
                    });

                    sqlite.updateStoryCommand(cmdId, { status: r.success ? 'COMMITTED' : 'REJECTED', wasmResult: r, errorText: null });
                    return {
                        kind: 'STORY_CHOOSE',
                        traceId,
                        cmdId,
                        cmdType,
                        sessionId,
                        payload: { choiceIdx, optionId, requiredAttr, targetScriptId },
                        result: r,
                    } as StoryCommandEffect;
                }

                if (handler === 'story_pay_confirm') {
                    const cost = Number(payload?.cost ?? 0) | 0;
                    const { StorySerializer } = await import('./StorySerializer');
                    const r = await StorySerializer.serializeConfirmCostWithOptions(cost, { traceId, emitVoucher: false });

                    const { StoryWasmAdapter } = await import('./StoryWasmAdapter');
                    const wasmAdapter = StoryWasmAdapter.getInstance();
                    await wasmAdapter.init();

                    sqlite.upsertStoryState({
                        sessionId,
                        fsmState: wasmAdapter.getFSMState(),
                        playerAttr: wasmAdapter.getPlayerAttribute(),
                        playerGold: wasmAdapter.getPlayerGold(),
                        lastCmdId: cmdId,
                    });

                    sqlite.updateStoryCommand(cmdId, { status: r.ok ? 'COMMITTED' : 'REJECTED', wasmResult: r, errorText: null });
                    return {
                        kind: 'STORY_PAY_CONFIRM',
                        traceId,
                        cmdId,
                        cmdType,
                        sessionId,
                        payload: { cost },
                        result: r,
                    } as StoryCommandEffect;
                }

                if (handler === 'story_chapter_select') {
                    const chapterId = String(payload?.chapterId ?? '');
                    const { StorySerializer } = await import('./StorySerializer');
                    const r = await StorySerializer.serializeChapterSelect(chapterId);
                    sqlite.updateStoryCommand(cmdId, { status: r.ok ? 'COMMITTED' : 'REJECTED', wasmResult: r, errorText: null });
                    sqlite.upsertStoryState({ sessionId, lastCmdId: cmdId });
                    return {
                        kind: 'STORY_CHAPTER_SELECT',
                        traceId,
                        cmdId,
                        cmdType,
                        sessionId,
                        payload: { chapterId },
                        result: r,
                    } as StoryCommandEffect;
                }

                if (handler === 'story_next') {
                    const stepId = Number(payload?.stepId ?? 0) | 0;
                    sqlite.updateStoryCommand(cmdId, { status: 'COMMITTED', wasmResult: { ok: true }, errorText: null });
                    sqlite.upsertStoryState({ sessionId, lastCmdId: cmdId });
                    return {
                        kind: 'STORY_NEXT',
                        traceId,
                        cmdId,
                        cmdType,
                        sessionId,
                        payload: { stepId },
                        result: { ok: true },
                    } as StoryCommandEffect;
                }

                sqlite.updateStoryCommand(cmdId, { status: 'SKIPPED', wasmResult: { cmdType }, errorText: null });
                sqlite.upsertStoryState({ sessionId, lastCmdId: cmdId });
                return { kind: 'NONE', traceId, cmdId, cmdType, sessionId } as StoryCommandEffect;
            });

            await this.applyEffect(effect);
            return effect;
        } catch (e: any) {
            try {
                const sqlite = SqliteAdapter.getInstance();
                await sqlite.transaction(async () => {
                    sqlite.updateStoryCommand(cmdId, { status: 'FAILED', errorText: e?.message ? String(e.message) : String(e) });
                });
            } catch { }
            return { kind: 'NONE', traceId, cmdId, cmdType, sessionId } as StoryCommandEffect;
        }
    }

    private static async applyEffect(effect: StoryCommandEffect): Promise<void> {
        if (!effect || effect.kind === 'NONE') return;

        TelemetryReporter.setTraceId(effect.traceId);

        const markApplied = async (): Promise<void> => {
            try {
                const sqlite = SqliteAdapter.getInstance();
                await sqlite.init();
                await sqlite.transaction(async () => {
                    sqlite.markStoryCommandEffectApplied(effect.cmdId, true);
                });
            } catch { }
        };

        if (effect.kind === 'STORY_CHOOSE') {
            const { choiceIdx, optionId, requiredAttr, targetScriptId } = effect.payload;
            const result = effect.result;

            try {
                const factStore = useFactStore();
                factStore.append({
                    header: {
                        traceId: effect.traceId,
                        timestamp: Date.now(),
                        type: 'FACT' as const,
                        domain: 'STORY'
                    },
                    payload: {
                        event: 'FACT_CHOICE_COMMIT_REQ',
                        idx: choiceIdx,
                        option_id: optionId,
                        required_attr: requiredAttr,
                        target_script_id: targetScriptId,
                        session_id: effect.sessionId,
                        ts: Date.now()
                    }
                });
            } catch { }

            try {
                const voucherStore = useVoucherStore();
                if (result.success) {
                    voucherStore.append({
                        header: { traceId: effect.traceId, timestamp: Date.now(), type: 'VOUCHER', domain: 'STORY' },
                        payload: {
                            event: 'VCH_BRANCH_SUCCESS',
                            choice_idx: choiceIdx,
                            option_id: optionId,
                            bonus: result.bonus,
                            target_script_id: targetScriptId || result.targetScriptId || 'NEXT_SCENE'
                        }
                    });
                } else {
                    voucherStore.append({
                        header: { traceId: effect.traceId, timestamp: Date.now(), type: 'VOUCHER', domain: 'UI_FEEDBACK' },
                        payload: { event: 'VCH_CHOICE_REJECTED', choice_idx: choiceIdx, reason: result.message }
                    });
                }
            } catch { }

            try {
                const { StoryRenderer } = await import('./StoryRenderer');
                StoryRenderer.render_branch(result as any, targetScriptId);
                if (!result.success && (!targetScriptId || String(result.message || '').includes('未找到分支'))) {
                    (StoryRenderer as any).createToast?.(`未找到分支映射：${optionId}`, 'error');
                }
            } catch { }

            void TelemetryReporter.report({
                type: 'CMD',
                name: 'dc_story_choose',
                status: result.success ? 'success' : 'rejected',
                data: { choiceIdx, optionId, requiredAttr, success: result.success, sessionId: effect.sessionId }
            });
            await markApplied();
            return;
        }

        if (effect.kind === 'STORY_PAY_CONFIRM') {
            const { cost } = effect.payload;
            const result = effect.result;

            try {
                const factStore = useFactStore();
                factStore.append({
                    header: {
                        traceId: effect.traceId,
                        timestamp: Date.now(),
                        type: 'FACT' as const,
                        domain: 'STORY'
                    },
                    payload: {
                        event: 'FACT_COST_CONFIRM_REQ',
                        cost,
                        session_id: effect.sessionId,
                        ts: Date.now()
                    }
                });
            } catch { }

            try {
                const voucherStore = useVoucherStore();
                if (result.ok) {
                    voucherStore.append({
                        header: { traceId: effect.traceId, timestamp: Date.now(), type: 'VOUCHER', domain: 'STORY' },
                        payload: { event: 'VCH_COST_SUCCESS', cost, balance: result.bal }
                    });
                } else {
                    voucherStore.append({
                        header: { traceId: effect.traceId, timestamp: Date.now(), type: 'VOUCHER', domain: 'UI_FEEDBACK' },
                        payload: { event: 'VCH_COST_FAILED', cost, balance: result.bal, reason: result.message }
                    });
                }
            } catch { }

            try {
                const { StoryRenderer } = await import('./StoryRenderer');
                StoryRenderer.render_cost(result as any);
            } catch { }

            void TelemetryReporter.report({
                type: 'CMD',
                name: 'dc_confirm_cost',
                status: result.ok ? 'success' : 'failed',
                data: { cost, balance: result.bal, ok: result.ok, sessionId: effect.sessionId }
            });
            await markApplied();
            return;
        }

        if (effect.kind === 'STORY_CHAPTER_SELECT') {
            const { chapterId } = effect.payload;
            const result = effect.result;

            if (!result.ok) {
                const hintText = result.message || '章节校验失败';
                try {
                    const voucherStore = useVoucherStore();
                    voucherStore.append({
                        header: { traceId: effect.traceId, timestamp: Date.now(), type: 'VOUCHER', domain: 'UI_FEEDBACK' },
                        payload: { event: 'VCH_LOCK_HINT', target: chapterId, hint_text: hintText }
                    });
                } catch { }
                try {
                    const { StoryRenderer } = await import('./StoryRenderer');
                    (StoryRenderer as any).createToast?.(hintText, 'error');
                } catch { }
                void TelemetryReporter.report({
                    type: 'CMD',
                    name: 'dc_chapter_select',
                    status: 'blocked',
                    data: { chapterId, reason: 'INVALID_CHAPTER' }
                });
                await markApplied();
                return;
            }

            try {
                const factStore = useFactStore();
                factStore.append({
                    header: {
                        traceId: effect.traceId,
                        timestamp: Date.now(),
                        type: 'FACT' as const,
                        domain: 'STORY'
                    },
                    payload: {
                        event: 'FACT_CHAP_SELECT_REQ',
                        chapter_id: chapterId,
                        ts: Date.now()
                    }
                });
            } catch { }

            void TelemetryReporter.report({
                type: 'CMD',
                name: 'dc_chapter_select',
                status: 'success',
                data: { chapterId }
            });

            try {
                const { useS99_2Store } = await import('@/U4_stores/S_106/S_99_2');
                const assetsStore = useS99_2Store();
                assetsStore.openAssetToast('energy', -1, '进入章节消耗体力');
            } catch { }
            await markApplied();
            return;
        }

        if (effect.kind === 'STORY_NEXT') {
            const { stepId } = effect.payload;
            try {
                const factStore = useFactStore();
                factStore.append({
                    header: {
                        traceId: effect.traceId,
                        timestamp: Date.now(),
                        type: 'FACT' as const,
                        domain: 'STORY'
                    },
                    payload: {
                        event: 'E_STORY_STEP',
                        step_id: stepId,
                        session_id: effect.sessionId,
                        ts: Date.now()
                    }
                });
            } catch { }

            try {
                const storyController = useS3_1Store();
                storyController.handleUserNext();
            } catch { }

            void TelemetryReporter.report({
                type: 'CMD',
                name: 'dc_story_next',
                status: 'success',
                data: { stepId, sessionId: effect.sessionId }
            });
            await markApplied();
        }
    }
}

/**
 * Story Input Domain Controller (Fact Layer)
 * 职责：捕获用户交互，生成不可变事实因 (Fact)，并触发 WASM 内核
 */
export class StoryInputDC {
    private static getSessionId(): string {
        return 'sess_01';
    }

    /**
     * 处理用户分支选择 (重构版 - 符合工单 M_02 要求)
     * @param choiceIdx 选项索引 (u8)
     * @param optionId 选项ID
     * @param requiredAttr 所需属性值 (默认为0，表示无要求)
     */
    static async dc_story_choose(choiceIdx: number, optionId: string, requiredAttr: number = 0): Promise<void> {
        const traceId = `story-choice-${Date.now()}`;
        TelemetryReporter.setTraceId(traceId);

        const sessionId = this.getSessionId();
        const sqlite = SqliteAdapter.getInstance();
        await sqlite.init();

        const cmdId = await sqlite.transaction(async () => {
            return sqlite.insertStoryCommand({
                domain: 'STORY',
                cmdType: 'STORY_CHOOSE',
                traceId,
                sessionId,
                payload: { choiceIdx, optionId, requiredAttr },
                status: 'PERSISTED',
            });
        });

        await StoryCommandDriver.processUntil(sessionId, cmdId);
    }

    /**
     * 处理章节选择 (P_7 -> P_2/P_3)
     * 需求：在进入章节前做统一门控校验
     * - 判断章节是否已解锁 (基于 unlock_map)
     * - 判断体力是否充足 (基于全局资产 Store)
     * - 失败时通过 UnlockResponder 触发 UI_FEEDBACK (VCH_LOCK_HINT)
     * - 成功时发 FACT_CHAP_SELECT_REQ，交由后端/DEP 进一步处理
     */
    static async dc_chapter_select(chapterId: string): Promise<boolean> {
        const traceId = `chap-select-${Date.now()}`;
        TelemetryReporter.setTraceId(traceId);
        const sessionId = this.getSessionId();

        const snapshotStore = useStorySnapshotStore();
        const unlockMap = snapshotStore.unlock_map || {};

        let gateLockHint: string | null = null;
        try {
            const { GateEvaluator } = await import('./GateEvaluator');
            const gate = await GateEvaluator.evaluate('USER_CLICK');

            for (const id of gate.unlock_list) {
                unlockMap[id] = true;
            }
            snapshotStore.unlock_map = { ...unlockMap };

            const h = gate.lock_hints.get(chapterId);
            if (typeof h === 'string' && h.trim().length > 0) gateLockHint = h;
        } catch (e) {
            console.warn('[StoryInputDC] GateEvaluator failed:', e);
        }

        const isUnlocked = gateLockHint ? false : (unlockMap[chapterId] ?? true);

        if (!isUnlocked) {
            const hintText = gateLockHint ? `未满足解锁条件：${gateLockHint}` : '该章节尚未解锁，请先完成前置章节';
            const voucherStore = (await import('@/U4_stores/S_Voucher/VoucherStore')).useVoucherStore();
            voucherStore.append({
                header: {
                    traceId,
                    timestamp: Date.now(),
                    type: 'VOUCHER',
                    domain: 'UI_FEEDBACK'
                },
                payload: {
                    event: 'VCH_LOCK_HINT',
                    target: chapterId,
                    hint_text: hintText
                }
            });

            try {
                const { StoryRenderer } = await import('./StoryRenderer');
                (StoryRenderer as any).createToast?.(hintText, 'error');
            } catch { }

            TelemetryReporter.report({
                type: 'CMD',
                name: 'dc_chapter_select',
                status: 'blocked',
                data: { chapterId, reason: 'LOCKED' }
            });

            return false;
        }

        try {
            const { useS99_2Store } = await import('@/U4_stores/S_106/S_99_2');
            const assetsStore = useS99_2Store();
            await assetsStore.initAssets();
            if ((assetsStore.energyCount ?? 0) <= 0) {
                const hintText = '体力不足，请恢复体力后再进入章节';
                const voucherStore = (await import('@/U4_stores/S_Voucher/VoucherStore')).useVoucherStore();
                voucherStore.append({
                    header: {
                        traceId,
                        timestamp: Date.now(),
                        type: 'VOUCHER',
                        domain: 'UI_FEEDBACK'
                    },
                    payload: {
                        event: 'VCH_LOCK_HINT',
                        target: chapterId,
                        hint_text: hintText
                    }
                });

                try {
                    const { StoryRenderer } = await import('./StoryRenderer');
                    (StoryRenderer as any).createToast?.(hintText, 'error');
                } catch { }

                TelemetryReporter.report({
                    type: 'CMD',
                    name: 'dc_chapter_select',
                    status: 'blocked',
                    data: { chapterId, reason: 'NO_ENERGY' }
                });

                return false;
            }
        } catch (e) {
            console.warn('[StoryInputDC] Assets check failed:', e);
        }

        const sqlite = SqliteAdapter.getInstance();
        await sqlite.init();
        const cmdId = await sqlite.transaction(async () => {
            return sqlite.insertStoryCommand({
                domain: 'STORY',
                cmdType: 'STORY_CHAPTER_SELECT',
                traceId,
                sessionId,
                payload: { chapterId },
                status: 'PERSISTED',
            });
        });
        const eff = await StoryCommandDriver.processUntil(sessionId, cmdId);
        if (eff && eff.kind === 'STORY_CHAPTER_SELECT') return !!eff.result.ok;
        return false;
    }

    /**
     * 处理“下一步”点击
     * @param stepId 当前脚本步骤 ID
     */
    static dc_story_next(stepId: number): void {
        const uiStore = useS104_UIStateStore();

        // 1. FSM Guard (JS 侧初步拦截)
        // 如果当前正在显示选项（Branching 状态），则禁止点击 Next
        if (uiStore.playerChoice.visible || uiStore.branchChoice.visible) {
            console.warn('[StoryInputDC] Guard: Next is disabled during branching.');
            return;
        }

        const traceId = `story-step-${Date.now()}`;
        TelemetryReporter.setTraceId(traceId);
        const sessionId = this.getSessionId();

        void (async () => {
            try {
                const sqlite = SqliteAdapter.getInstance();
                await sqlite.init();
                const cmdId = await sqlite.transaction(async () => {
                    return sqlite.insertStoryCommand({
                        domain: 'STORY',
                        cmdType: 'STORY_NEXT',
                        traceId,
                        sessionId,
                        payload: { stepId },
                        status: 'PERSISTED',
                    });
                });
                await StoryCommandDriver.processUntil(sessionId, cmdId);
            } catch { }
        })();
    }

    /**
     * 处理费用确认
     * @param cost 消耗金额
     */
    static async dc_confirm_cost(cost: number): Promise<void> {
        const traceId = `story-pay-${Date.now()}`;
        TelemetryReporter.setTraceId(traceId);
        const sessionId = this.getSessionId();

        const sqlite = SqliteAdapter.getInstance();
        await sqlite.init();
        const cmdId = await sqlite.transaction(async () => {
            return sqlite.insertStoryCommand({
                domain: 'STORY',
                cmdType: 'STORY_PAY_CONFIRM',
                traceId,
                sessionId,
                payload: { cost },
                status: 'PERSISTED',
            });
        });
        await StoryCommandDriver.processUntil(sessionId, cmdId);
    }
}
