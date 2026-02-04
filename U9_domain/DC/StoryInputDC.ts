import { useFactStore } from '@/U4_stores/S_Fact/FactStore';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';
import { useS104_UIStateStore } from '@/U4_stores/S_104/S_104_uiState';
import { useS3_1Store } from '@/U4_stores/S_104/S_3_1';
import { useStorySnapshotStore } from '@/U4_stores/S_Snapshot/StorySnapshotStore';

/**
 * Story Input Domain Controller (Fact Layer)
 * 职责：捕获用户交互，生成不可变事实因 (Fact)，并触发 WASM 内核
 */
export class StoryInputDC {
    /**
     * 处理用户分支选择 (重构版 - 符合工单 M_02 要求)
     * @param choiceIdx 选项索引 (u8)
     * @param optionId 选项ID
     * @param requiredAttr 所需属性值 (默认为0，表示无要求)
     */
    static async dc_story_choose(choiceIdx: number, optionId: string, requiredAttr: number = 0): Promise<void> {
        const traceId = `story-choice-${Date.now()}`;
        TelemetryReporter.setTraceId(traceId);

        let targetScriptId: string | undefined = undefined;
        try {
            const beatDispatchMap = (await import('@/U8_config/T03_BeatDispatchMap')).default as any;
            const route = beatDispatchMap ? beatDispatchMap[optionId] : null;
            if (route && typeof route.target_script_id === 'string' && route.target_script_id.trim()) {
                targetScriptId = route.target_script_id;
            }
        } catch { }

        if (!targetScriptId) {
            try {
                const { StoryRenderer } = await import('./StoryRenderer');
                (StoryRenderer as any).createToast?.(`未找到分支映射：${optionId}`, 'error');
            } catch { }
            TelemetryReporter.report({
                type: 'CMD',
                name: 'dc_story_choose',
                status: 'rejected',
                data: { choiceIdx, optionId, requiredAttr, reason: 'ROUTE_NOT_FOUND' }
            });
            return;
        }

        // 1. 生成事实果 (Fact)
        const fact = {
            header: {
                traceId,
                timestamp: Date.now(),
                type: 'FACT' as const,
                domain: 'STORY'
            },
            payload: {
                event: 'FACT_CHOICE_COMMIT_REQ',
                idx: choiceIdx, // Struct Choice { idx: u8 }
                option_id: optionId,
                required_attr: requiredAttr, // 新增：属性要求
                ts: Date.now()
            }
        };

        // 2. 事实因落库 (FactStore)
        const factStore = useFactStore();
        factStore.append(fact);

        console.log('[StoryInputDC] Choice Fact emitted:', fact);

        // 3. 触发 Serializer (属性校验 + WASM 调用)
        const { StorySerializer } = await import('./StorySerializer');
        const result = await StorySerializer.serializeChoice(choiceIdx, optionId, requiredAttr, targetScriptId);

        // 4. 触发 Renderer (特效播放 + 场景切换)
        const { StoryRenderer } = await import('./StoryRenderer');
        StoryRenderer.render_branch(result, targetScriptId);

        // 5. 遥测报告
        TelemetryReporter.report({
            type: 'CMD',
            name: 'dc_story_choose',
            status: result.success ? 'success' : 'rejected',
            data: { choiceIdx, optionId, requiredAttr, success: result.success }
        });

        console.log(`[StoryInputDC] ✅ dc_story_choose completed: ${result.success ? 'SUCCESS' : 'REJECTED'}`);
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

        try {
            const { StorySerializer } = await import('./StorySerializer');
            const r = await StorySerializer.serializeChapterSelect(chapterId);
            if (!r.ok) {
                const hintText = r.message || '章节校验失败';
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
                    data: { chapterId, reason: 'INVALID_CHAPTER' }
                });

                return false;
            }
        } catch (e) {
            console.warn('[StoryInputDC] Chapter serializer failed:', e);
        }

        const fact = {
            header: {
                traceId,
                timestamp: Date.now(),
                type: 'FACT' as const,
                domain: 'STORY'
            },
            payload: {
                event: 'FACT_CHAP_SELECT_REQ',
                chapter_id: chapterId,
                ts: Date.now()
            }
        };

        const factStore = useFactStore();
        factStore.append(fact);

        TelemetryReporter.report({
            type: 'CMD',
            name: 'dc_chapter_select',
            status: 'success',
            data: { chapterId }
        });

        return true;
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

        // 2. 生成事实果 (Fact)
        const fact = {
            header: {
                traceId,
                timestamp: Date.now(),
                type: 'FACT' as const,
                domain: 'STORY'
            },
            payload: {
                event: 'E_STORY_STEP',
                step_id: stepId,
                ts: Date.now()
            }
        };

        // 3. 事实因落库 (FactStore)
        const factStore = useFactStore();
        factStore.append(fact);

        console.log('[StoryInputDC] Fact emitted:', fact);

        // 4. 触发凭证因裁决 (WASM Kernel)
        // 实际：调用 StoryController (S_3_1) 执行业务逻辑
        const storyController = useS3_1Store();

        // 如果是在自动播放中点击，则尝试跳过等待直接进入下一句
        // 或者如果处于等待输入状态，则执行下一句
        storyController.handleUserNext();

        TelemetryReporter.report({
            type: 'CMD',
            name: 'dc_story_next',
            status: 'success',
            data: { stepId }
        });
    }

    /**
     * 处理费用确认
     * @param cost 消耗金额
     */
    static async dc_confirm_cost(cost: number): Promise<void> {
        const traceId = `story-pay-${Date.now()}`;
        TelemetryReporter.setTraceId(traceId);

        // 1. 生成事实果 (Fact)
        const fact = {
            header: {
                traceId,
                timestamp: Date.now(),
                type: 'FACT' as const,
                domain: 'STORY'
            },
            payload: {
                event: 'FACT_COST_CONFIRM_REQ',
                cost: cost,
                ts: Date.now()
            }
        };

        // 2. 事实因落库
        const factStore = useFactStore();
        factStore.append(fact);

        console.log('[StoryInputDC] Cost Fact emitted:', fact);

        // 3. 触发 Serializer (WASM 扣费逻辑)
        const { StorySerializer } = await import('./StorySerializer');
        const result = await StorySerializer.serializeConfirmCost(cost);

        // 4. 触发 Renderer (UI 反馈)
        const { StoryRenderer } = await import('./StoryRenderer');
        StoryRenderer.render_cost(result);

        // 5. 遥测报告
        TelemetryReporter.report({
            type: 'CMD',
            name: 'dc_confirm_cost',
            status: result.ok ? 'success' : 'failed',
            data: { cost, balance: result.bal, ok: result.ok }
        });

        console.log(`[StoryInputDC] ✅ dc_confirm_cost completed: ${result.ok ? 'SUCCESS' : 'FAILED'}`);
    }
}
