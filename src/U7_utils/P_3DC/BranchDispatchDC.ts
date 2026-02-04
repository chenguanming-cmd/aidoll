import { useFactStore } from '@/U4_stores/S_Fact/FactStore';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';
import { WasmAdapter } from '@/U9_domain/DC/core/WasmAdapter';
import { CommandExecutor } from '@/U9_domain/DC/core/CommandExecutor';
import { SqliteAdapter } from '@/U9_domain/DC/core/SqliteAdapter';
import { BranchDispatchResponder as DCResponder } from '@/U9_domain/DC/BranchDispatchResponder';
import { useVoucherStore } from '@/U4_stores/S_Voucher/VoucherStore';

/**
 * 分发控制器 (Dispatch Controller) - Fact Layer
 * 职责：捕获用户分支选择，生成不可变事实因 (Fact: FACT_CHOICE_COMMIT_REQ)
 * 工单：T03 - 主线节拍推进与分支选择 (WASM 实现版)
 */
export class BranchDispatchDC {
    /**
     * 处理用户分支选择
     * @param choiceId 选项ID (e.g., "TASK", "LORE", "LOVE")
     * @param nodePtr 当前节点指针
     * @param sessionId 会话ID
     */
    static dc_branch_select(
        choiceId: string,
        nodePtr: number,
        sessionId: string = 'sess_01'
    ): void {
        const traceId = `branch-${choiceId}-${Date.now()}`;
        TelemetryReporter.setTraceId(traceId);

        // 1. 生成事实果 (Fact)
        const fact = {
            header: {
                traceId,
                timestamp: Date.now(),
                type: 'FACT' as const,
                domain: 'BRANCH_DISPATCH'
            },
            payload: {
                event: 'FACT_CHOICE_COMMIT_REQ',
                session_id: sessionId,
                choice_code: choiceId,
                node_pointer: nodePtr,
                ts: Date.now()
            }
        };

        // 2. 事实因落库 (FactStore)
        const factStore = useFactStore();
        factStore.append(fact);

        console.log('[BranchDispatchDC] Fact emitted:', fact);

        // 3a. 触发 WASM 裁决（可能不可用）
        const adapter = WasmAdapter.getInstance();
        const commands = adapter.dispatchBranch(choiceId, nodePtr);

        // 3b. SQL 路由解析与逻辑追踪，并在 WASM 无指令时执行 SQL 回退
        try {
            const sqlite = SqliteAdapter.getInstance();
            sqlite.init().then(async () => {
                let route = sqlite.resolveBranch(choiceId);
                if (!route) {
                    try {
                        const { default: beatDispatchMap } = await import('@/U8_config/T03_BeatDispatchMap');
                        sqlite.syncData(beatDispatchMap);
                        route = sqlite.resolveBranch(choiceId);
                    } catch { }
                }
                const result = route ? { target_script_id: route.target_script_id, target_pack_id: route.target_pack_id } : {};
                sqlite.logTrace('BRANCH_SELECT', { choiceId, nodePtr }, route?.rule_id ?? '', 'branch_routing_rules', result);
                if ((!commands || commands.length === 0) && route) {
                    await DCResponder.handleBranchSwitch({
                        newScriptId: route.target_script_id,
                        packId: route.target_pack_id,
                        timelineReset: true,
                        sessionId
                    });
                }
            }).catch(() => { });
        } catch { }

        // 4. 执行 WASM 指令
        if (commands.length > 0) {
            CommandExecutor.execute(commands);
        }

        TelemetryReporter.report({
            type: 'CMD',
            name: 'dc_branch_select',
            status: 'success',
            data: { choiceId, nodePtr }
        });
    }

    /**
     * 主线节拍推进（用户点击"下一步"）
     */
    static dc_beat_advance(beatId: string, sessionId: string = 'sess_01'): void {
        const traceId = `beat-${beatId}-${Date.now()}`;
        TelemetryReporter.setTraceId(traceId);

        const fact = {
            header: {
                traceId,
                timestamp: Date.now(),
                type: 'FACT' as const,
                domain: 'BRANCH_DISPATCH'
            },
            payload: {
                event: 'FACT_BEAT_ADVANCE_REQ',
                session_id: sessionId,
                beat_id: beatId,
                ts: Date.now()
            }
        };

        const factStore = useFactStore();
        factStore.append(fact);

        console.log('[BranchDispatchDC] Beat advance fact emitted:', fact);

        // 触发 WASM 推进
        const adapter = WasmAdapter.getInstance();
        const commands = adapter.dispatch('STORY_NEXT');
        if (commands.length > 0) {
            CommandExecutor.execute(commands);
        }

        TelemetryReporter.report({
            type: 'CMD',
            name: 'dc_beat_advance',
            status: 'success',
            data: { beatId }
        });
    }

    /**
     * 结算提交（写入状态并聚合解锁）
     */
    static dc_settle_submit(payload: {
        type: 'JOIN_GIRL' | 'KILL_BOSS' | 'CLEAR_SCRIPT';
        girlId?: string;
        bossId?: string;
        scriptId?: string;
        clearS31?: boolean;
        clearS34?: boolean;
        clearS35?: boolean;
        sessionId?: string;
    }): void {
        const traceId = `settle-${payload.type}-${Date.now()}`;
        TelemetryReporter.setTraceId(traceId);

        const fact = {
            header: {
                traceId,
                timestamp: Date.now(),
                type: 'FACT' as const,
                domain: 'BRANCH_DISPATCH'
            },
            payload: {
                event: 'FACT_STATEWRITE_COMMIT',
                type: payload.type,
                session_id: payload.sessionId ?? 'sess_01',
                girl_id: payload.girlId,
                boss_id: payload.bossId,
                script_id: payload.scriptId,
                clear_s31: payload.clearS31 ?? false,
                clear_s34: payload.clearS34 ?? false,
                clear_s35: payload.clearS35 ?? false,
                ts: Date.now()
            }
        };

        const factStore = useFactStore();
        factStore.append(fact);

        try {
            const sqlite = SqliteAdapter.getInstance();
            sqlite.init().then(() => {
                if (payload.type === 'JOIN_GIRL' && payload.girlId) {
                    sqlite.writeJoin(payload.girlId, true);
                } else if (payload.type === 'KILL_BOSS' && payload.bossId) {
                    sqlite.writeKill(payload.bossId, true);
                } else if (payload.type === 'CLEAR_SCRIPT' && payload.scriptId) {
                    sqlite.writeClear(payload.scriptId, payload.clearS31 ?? false, payload.clearS34 ?? false, payload.clearS35 ?? false);
                }

                const unlocked = sqlite.isSecretAnyR09();
                sqlite.logTrace(
                    'SETTLE_SUBMIT',
                    payload,
                    '',
                    't05_t07_pipeline',
                    { gate: 'SECRET_R09', unlocked }
                );

                const voucherStore = useVoucherStore();
                console.log('[VoucherPipeline] 准备入账：VCH_SECRET_GATE_R09', { traceId, unlocked, gate: 'R09', source: payload.type });
                voucherStore.append({
                    header: {
                        traceId,
                        timestamp: Date.now(),
                        type: 'VOUCHER',
                        domain: 'UNLOCK'
                    },
                    payload: {
                        event: 'VCH_SECRET_GATE_R09',
                        unlocked,
                        gate: 'R09',
                        source: payload.type
                    }
                });

                if (payload.type === 'KILL_BOSS' && payload.bossId === 'R06') {
                    console.log('[VoucherPipeline] 准备入账：VCH_KILL_R06', { traceId, boss: payload.bossId });
                    voucherStore.append({
                        header: {
                            traceId,
                            timestamp: Date.now(),
                            type: 'VOUCHER',
                            domain: 'STATE'
                        },
                        payload: {
                            event: 'VCH_KILL_R06',
                            state_delta: ['KILL_R06'],
                            message: 'Boss R06 已击杀'
                        }
                    });
                }

                console.log('[VoucherPipeline] 准备入账：VCH_REWARD_GRANT', { traceId, items: [{ asset: 'gold', amount: 100 }] });
                voucherStore.append({
                    header: {
                        traceId,
                        timestamp: Date.now(),
                        type: 'VOUCHER',
                        domain: 'REWARD'
                    },
                    payload: {
                        event: 'VCH_REWARD_GRANT',
                        source: 'COMPLETE',
                        items: [{ asset: 'gold', amount: 100 }],
                        note: '章节结算奖励'
                    }
                });
            }).catch((e) => {
                console.error('[BranchDispatchDC] SQL/Voucher pipeline failed:', e);
            });
        } catch { }

        TelemetryReporter.report({
            type: 'CMD',
            name: 'dc_settle_submit',
            status: 'success',
            data: { type: payload.type }
        });
    }

    /**
     * 门控评估 (T06)
     * 触发源：状态变更自动触发 / 用户点击锁
     */
    static async dc_gate_evaluate(triggerSource: string = 'STATE_CHANGE'): Promise<void> {
        const traceId = `gate-eval-${Date.now()}`;
        TelemetryReporter.setTraceId(traceId);

        const fact = {
            header: {
                traceId,
                timestamp: Date.now(),
                type: 'FACT' as const,
                domain: 'BRANCH_DISPATCH'
            },
            payload: {
                event: 'FACT_UNLOCK_EVAL_REQ',
                trigger_source: triggerSource,
                ts: Date.now()
            }
        };

        const factStore = useFactStore();
        factStore.append(fact);

        try {
            const { GateEvaluator } = await import('@/U9_domain/DC/GateEvaluator');
            const result = await GateEvaluator.evaluate(triggerSource);

            const voucherStore = useVoucherStore();

            // 处理解锁
            if (result.unlock_list.length > 0) {
                console.log('[BranchDispatchDC] Gate unlocked:', result.unlock_list);
                voucherStore.append({
                    header: {
                        traceId,
                        timestamp: Date.now(),
                        type: 'VOUCHER',
                        domain: 'UNLOCK'
                    },
                    payload: {
                        event: 'VCH_UNLOCK_BATCH',
                        unlock_list: result.unlock_list,
                        source: 'GATE_EVALUATOR'
                    }
                });
            }

            // 处理锁定提示 (仅点击触发时)
            if (triggerSource === 'USER_CLICK_LOCK' && result.lock_hints.size > 0) {
                result.lock_hints.forEach((hint: string, gateId: string) => {
                    voucherStore.append({
                        header: {
                            traceId,
                            timestamp: Date.now(),
                            type: 'VOUCHER',
                            domain: 'UI_FEEDBACK'
                        },
                        payload: {
                            event: 'VCH_LOCK_HINT',
                            target: gateId,
                            hint_text: hint
                        }
                    });
                });
            }

        } catch (e) {
            console.error('[BranchDispatchDC] Gate evaluation failed:', e);
        }

        TelemetryReporter.report({
            type: 'CMD',
            name: 'dc_gate_evaluate',
            status: 'success',
            data: { triggerSource }
        });
    }
}
