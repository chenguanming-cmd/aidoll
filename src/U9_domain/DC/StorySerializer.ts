import { WasmAdapter } from './core/WasmAdapter';
import { useVoucherStore } from '@/U4_stores/S_Voucher/VoucherStore';

/**
 * Story Choice Result (对应 WASM Output Protocol)
 * Struct Result { success: bool, bonus: [i32] }
 */
export interface StoryChoiceResult {
    success: boolean;
    bonus: number[];
    targetScriptId?: string;
    message?: string;
}

/**
 * Story Pay Result
 */
export interface StoryPayResult {
    ok: boolean;
    bal: number;
    message?: string;
}

export interface StoryChapterSelectResult {
    ok: boolean;
    message?: string;
}

export interface StorySerializerOptions {
    traceId?: string;
    emitVoucher?: boolean;
}

/**
 * Story Serializer (连接 JS 与 WASM)
 * 职责：
 * 1. 将 JS 选择数据序列化到 WASM Input Buffer
 * 2. 调用 WASM Kernel 进行属性校验和 FSM 状态转换
 * 3. 从 WASM Output Buffer 读取结果
 * 4. 根据结果生成 Voucher
 */
export class StorySerializer {
    private static wasmAdapter: WasmAdapter = WasmAdapter.getInstance();

    /**
     * 序列化分支选择并调用 WASM (使用真实 Shared Memory)
     * @param choiceIdx 选项索引 (u8)
     * @param optionId 选项ID (业务标识)
     * @param requiredAttr 所需属性值 (用于校验 Attr >= Req)
     * @returns 校验结果
     */
    static async serializeChoice(
        choiceIdx: number,
        optionId: string,
        requiredAttr: number = 0,
        targetScriptId?: string,
        opts?: StorySerializerOptions
    ): Promise<StoryChoiceResult> {
        console.log(`[StorySerializer] Serializing choice: idx=${choiceIdx}, optionId=${optionId}, requiredAttr=${requiredAttr}`);
        const traceId = opts?.traceId ?? `story-choice-${Date.now()}`;
        const emitVoucher = opts?.emitVoucher !== false;

        try {
            // 获取 WASM Adapter
            const { StoryWasmAdapter } = await import('./StoryWasmAdapter');
            const wasmAdapter = StoryWasmAdapter.getInstance();

            // 确保 WASM 已初始化
            await wasmAdapter.init();

            // ==================== 真实 Shared Memory 实现 ====================

            const fsmBefore = wasmAdapter.getFSMState();
            const attrBefore = wasmAdapter.getPlayerAttribute();

            if (fsmBefore !== 2) {
                if (fsmBefore !== 1) {
                    wasmAdapter.setFSMState(1);
                }
                wasmAdapter.transitionToBranching();
            }

            const fsmReady = wasmAdapter.getFSMState();

            // 1. 写入 Input Buffer (Shared Memory)
            wasmAdapter.writeChoiceToInput(choiceIdx, requiredAttr);

            // 2. 调用 WASM Kernel (执行属性校验和 FSM 状态转换)
            wasmAdapter.handleChoice();

            // 3. 从 Output Buffer 读取结果 (Shared Memory)
            const wasmResult = wasmAdapter.readResultFromOutput();

            // 4. 转换为 JS 结构
            const result: StoryChoiceResult = {
                success: wasmResult.success,
                bonus: wasmResult.bonus,
                targetScriptId,
                message: wasmResult.success
                    ? `属性满足，选择成功`
                    : (fsmReady !== 2
                        ? `当前不在分支选择状态（state=${fsmReady}），请稍后重试`
                        : `属性不足（当前=${attrBefore}，需要=${requiredAttr}），请提升属性后再试`)
            };

            console.log('[StorySerializer] WASM Result:', result);

            // 5. 根据结果生成 Voucher
            if (emitVoucher) this.generateVoucher(traceId, choiceIdx, optionId, result);

            return result;

        } catch (error) {
            console.error('[StorySerializer] Serialization failed:', error);

            // 回退到 JS 模拟 (仅作为降级方案)
            console.warn('[StorySerializer] Falling back to JS simulation...');
            const currentAttr = this.getCurrentPlayerAttribute();
            const success = currentAttr >= requiredAttr;

            return {
                success,
                bonus: success ? this.calculateBonus(choiceIdx) : [],
                targetScriptId,
                message: success
                    ? `属性满足 (${currentAttr} >= ${requiredAttr})`
                    : `属性不足 (${currentAttr} < ${requiredAttr})，请提升属性后再试`
            };
        }
    }

    /**
     * 序列化费用确认并调用 WASM
     * @param cost 消耗金额
     * @returns 支付结果
     */
    static async serializeConfirmCost(cost: number): Promise<StoryPayResult> {
        console.log(`[StorySerializer] Serializing confirm cost: ${cost}`);
        const traceId = `story-pay-${Date.now()}`;
        const emitVoucher = true;

        try {
            const { StoryWasmAdapter } = await import('./StoryWasmAdapter');
            const wasmAdapter = StoryWasmAdapter.getInstance();
            await wasmAdapter.init();

            // 1. 写入 Input Buffer
            wasmAdapter.writePayToInput(cost);

            // 2. 调用 WASM Kernel
            wasmAdapter.handleConfirmCost();

            // 3. 读取结果
            const wasmResult = wasmAdapter.readPayResultFromOutput();

            const result: StoryPayResult = {
                ok: wasmResult.ok,
                bal: wasmResult.bal,
                message: wasmResult.ok ? '支付成功' : '余额不足'
            };

            console.log('[StorySerializer] Pay WASM Result:', result);

            // 4. 生成 Voucher
            if (emitVoucher) this.generatePayVoucher(traceId, cost, result);

            return result;
        } catch (error) {
            console.error('[StorySerializer] Pay serialization failed:', error);
            return { ok: false, bal: 0, message: '系统错误' };
        }
    }

    static async serializeConfirmCostWithOptions(cost: number, opts?: StorySerializerOptions): Promise<StoryPayResult> {
        console.log(`[StorySerializer] Serializing confirm cost: ${cost}`);
        const traceId = opts?.traceId ?? `story-pay-${Date.now()}`;
        const emitVoucher = opts?.emitVoucher !== false;

        try {
            const { StoryWasmAdapter } = await import('./StoryWasmAdapter');
            const wasmAdapter = StoryWasmAdapter.getInstance();
            await wasmAdapter.init();

            wasmAdapter.writePayToInput(cost);
            wasmAdapter.handleConfirmCost();
            const wasmResult = wasmAdapter.readPayResultFromOutput();

            const result: StoryPayResult = {
                ok: wasmResult.ok,
                bal: wasmResult.bal,
                message: wasmResult.ok ? '支付成功' : '余额不足'
            };

            console.log('[StorySerializer] Pay WASM Result:', result);

            if (emitVoucher) this.generatePayVoucher(traceId, cost, result);

            return result;
        } catch (error) {
            console.error('[StorySerializer] Pay serialization failed:', error);
            return { ok: false, bal: 0, message: '系统错误' };
        }
    }

    static async serializeChapterSelect(chapterId: string): Promise<StoryChapterSelectResult> {
        const m = /(\d+)/.exec(chapterId);
        const chapterCode = m ? Number(m[1]) : 0;

        try {
            const { StoryWasmAdapter } = await import('./StoryWasmAdapter');
            const wasmAdapter = StoryWasmAdapter.getInstance();
            await wasmAdapter.init();

            wasmAdapter.writeChapterSelectToInput(chapterCode);
            wasmAdapter.handleChapterSelect();

            const wasmResult = wasmAdapter.readPayResultFromOutput();
            return { ok: wasmResult.ok, message: wasmResult.ok ? '章节ID校验通过' : '章节ID校验失败' };
        } catch (error) {
            console.error('[StorySerializer] Chapter select serialization failed:', error);
            return { ok: false, message: '系统错误' };
        }
    }

    /**
     * 获取玩家当前属性值
     * TODO: 实际应从 StorySnapshotStore 或 WASM 内存读取
     */
    private static getCurrentPlayerAttribute(): number {
        // 临时实现：返回模拟值
        // 实际应该从 useStorySnapshotStore().playerAttributes 获取
        return 10; // 假设玩家当前属性为 10
    }

    /**
     * 计算选择奖励
     * TODO: 实际应由 WASM 计算或从配置读取
     */
    private static calculateBonus(choiceIdx: number): number[] {
        // 临时实现：根据选项返回不同奖励
        const bonusMap: Record<number, number[]> = {
            0: [100, 50],  // 选项1: 金币+100, 经验+50
            1: [80, 60],   // 选项2: 金币+80, 经验+60
            2: [120, 40],  // 选项3: 金币+120, 经验+40
            3: [90, 70],   // 选项4: 金币+90, 经验+70
        };
        return bonusMap[choiceIdx] || [0, 0];
    }

    /**
     * 生成 Voucher (凭证果)
     */
    private static generateVoucher(
        traceId: string,
        choiceIdx: number,
        optionId: string,
        result: StoryChoiceResult
    ): void {
        const voucherStore = useVoucherStore();

        if (result.success) {
            // 成功：生成跳转凭证
            voucherStore.append({
                header: {
                    traceId,
                    timestamp: Date.now(),
                    type: 'VOUCHER',
                    domain: 'STORY'
                },
                payload: {
                    event: 'VCH_BRANCH_SUCCESS',
                    choice_idx: choiceIdx,
                    option_id: optionId,
                    bonus: result.bonus,
                    target_script_id: result.targetScriptId || 'NEXT_SCENE'
                }
            });
        } else {
            // 失败：生成错误提示凭证
            voucherStore.append({
                header: {
                    traceId,
                    timestamp: Date.now(),
                    type: 'VOUCHER',
                    domain: 'UI_FEEDBACK'
                },
                payload: {
                    event: 'VCH_CHOICE_REJECTED',
                    choice_idx: choiceIdx,
                    reason: result.message
                }
            });
        }

        console.log('[StorySerializer] Voucher generated:', result.success ? 'VCH_BRANCH_SUCCESS' : 'VCH_CHOICE_REJECTED');
    }

    /**
     * 生成支付 Voucher
     */
    private static generatePayVoucher(traceId: string, cost: number, result: StoryPayResult): void {
        const voucherStore = useVoucherStore();

        if (result.ok) {
            voucherStore.append({
                header: {
                    traceId,
                    timestamp: Date.now(),
                    type: 'VOUCHER',
                    domain: 'STORY'
                },
                payload: {
                    event: 'VCH_COST_SUCCESS',
                    cost: cost,
                    balance: result.bal
                }
            });
        } else {
            voucherStore.append({
                header: {
                    traceId,
                    timestamp: Date.now(),
                    type: 'VOUCHER',
                    domain: 'UI_FEEDBACK'
                },
                payload: {
                    event: 'VCH_COST_FAILED',
                    cost: cost,
                    balance: result.bal,
                    reason: result.message
                }
            });
        }
    }
}
