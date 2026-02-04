import { WasmAdapter } from './core/WasmAdapter';

/**
 * Story WASM Adapter
 * 职责：封装 WASM Story 模块的调用，提供 Shared Memory 读写接口
 */
export class StoryWasmAdapter {
    private static instance: StoryWasmAdapter | null = null;
    private wasmAdapter: WasmAdapter;
    private memory: WebAssembly.Memory | null = null;
    private inputBufferPtr: number = 0;
    private outputBufferPtr: number = 0;

    private constructor() {
        this.wasmAdapter = WasmAdapter.getInstance();
    }

    static getInstance(): StoryWasmAdapter {
        if (!this.instance) {
            this.instance = new StoryWasmAdapter();
        }
        return this.instance;
    }

    /**
     * 初始化 (获取 Memory 和 Buffer 指针)
     */
    async init(): Promise<void> {
        await this.wasmAdapter.init();

        const exports = (this.wasmAdapter as any).exports;
        if (!exports) {
            throw new Error('[StoryWasmAdapter] WASM not initialized');
        }

        // 获取 Shared Memory
        this.memory = exports.memory;

        // 获取 Buffer 指针 (假设 WASM 已导出这些函数)
        if (typeof exports.story_get_input_ptr === 'function') {
            this.inputBufferPtr = exports.story_get_input_ptr();
        }
        if (typeof exports.story_get_output_ptr === 'function') {
            this.outputBufferPtr = exports.story_get_output_ptr();
        }

        console.log('[StoryWasmAdapter] Initialized - Input Buffer:', this.inputBufferPtr, 'Output Buffer:', this.outputBufferPtr);
    }

    /**
     * 写入选择数据到 Input Buffer
     * @param choiceIdx 选项索引 (u8)
     * @param requiredAttr 所需属性值 (i32)
     */
    writeChoiceToInput(choiceIdx: number, requiredAttr: number): void {
        if (!this.memory) {
            throw new Error('[StoryWasmAdapter] Memory not initialized');
        }

        const buffer = new DataView(this.memory.buffer);

        // 写入 choice_idx (offset 0, u8)
        buffer.setUint8(this.inputBufferPtr + 0, choiceIdx);

        // 写入 required_attr (offset 4, i32)
        buffer.setInt32(this.inputBufferPtr + 4, requiredAttr, true); // true = little-endian

        console.log(`[StoryWasmAdapter] Input written - idx: ${choiceIdx}, requiredAttr: ${requiredAttr}`);
    }

    /**
     * 写入支付数据到 Input Buffer
     * @param cost 消耗金额 (i32)
     */
    writePayToInput(cost: number): void {
        if (!this.memory) {
            throw new Error('[StoryWasmAdapter] Memory not initialized');
        }

        const buffer = new DataView(this.memory.buffer);

        // 写入 action (offset 1, u8). 1 = PayAction.CONFIRM
        buffer.setUint8(this.inputBufferPtr + 1, 1);

        // 写入 cost (offset 4, i32)
        buffer.setInt32(this.inputBufferPtr + 4, cost, true);

        console.log(`[StoryWasmAdapter] Pay Input written - cost: ${cost}`);
    }

    writeChapterSelectToInput(chapterCode: number): void {
        if (!this.memory) {
            throw new Error('[StoryWasmAdapter] Memory not initialized');
        }

        const buffer = new DataView(this.memory.buffer);
        buffer.setUint8(this.inputBufferPtr + 1, 2);
        buffer.setInt32(this.inputBufferPtr + 4, chapterCode, true);
        console.log(`[StoryWasmAdapter] Chapter Input written - code: ${chapterCode}`);
    }

    /**
     * 从 Output Buffer 读取结果
     * @returns { success: boolean, bonus: number[] }
     */
    readResultFromOutput(): { success: boolean; bonus: number[] } {
        if (!this.memory) {
            throw new Error('[StoryWasmAdapter] Memory not initialized');
        }

        const buffer = new DataView(this.memory.buffer);

        // 读取 success (offset 0, bool as u8)
        const success = buffer.getUint8(this.outputBufferPtr + 0) !== 0;

        // 读取 bonus_count (offset 4, i32)
        const bonusCount = buffer.getInt32(this.outputBufferPtr + 4, true);

        // 读取 bonus 数组
        const bonus: number[] = [];
        if (bonusCount > 0) {
            bonus.push(buffer.getInt32(this.outputBufferPtr + 8, true)); // bonus_0
        }
        if (bonusCount > 1) {
            bonus.push(buffer.getInt32(this.outputBufferPtr + 12, true)); // bonus_1
        }

        console.log(`[StoryWasmAdapter] Output read - success: ${success}, bonus: [${bonus.join(', ')}]`);

        return { success, bonus };
    }

    /**
     * 从 Output Buffer 读取支付结果
     * @returns { ok: boolean, bal: number }
     */
    readPayResultFromOutput(): { ok: boolean; bal: number } {
        if (!this.memory) {
            throw new Error('[StoryWasmAdapter] Memory not initialized');
        }

        const buffer = new DataView(this.memory.buffer);

        // 读取 ok (offset 0, bool as u8)
        const ok = buffer.getUint8(this.outputBufferPtr + 0) !== 0;

        // 读取 balance (offset 8, i32)
        const bal = buffer.getInt32(this.outputBufferPtr + 8, true);

        console.log(`[StoryWasmAdapter] Pay Output read - ok: ${ok}, bal: ${bal}`);

        return { ok, bal };
    }

    /**
     * 调用 WASM story_handle_choice 函数
     */
    handleChoice(): void {
        const exports = (this.wasmAdapter as any).exports;
        if (!exports || typeof exports.story_handle_choice !== 'function') {
            console.warn('[StoryWasmAdapter] story_handle_choice not available in WASM');
            return;
        }

        exports.story_handle_choice();
        console.log('[StoryWasmAdapter] ✅ story_handle_choice called');
    }

    /**
     * 调用 WASM story_handle_confirm_cost 函数
     */
    handleConfirmCost(): void {
        const exports = (this.wasmAdapter as any).exports;
        if (!exports || typeof exports.story_handle_confirm_cost !== 'function') {
            console.warn('[StoryWasmAdapter] story_handle_confirm_cost not available in WASM');
            return;
        }

        exports.story_handle_confirm_cost();
        console.log('[StoryWasmAdapter] ✅ story_handle_confirm_cost called');
    }

    handleChapterSelect(): void {
        const exports = (this.wasmAdapter as any).exports;
        if (!exports || typeof exports.story_handle_chapter_select !== 'function') {
            console.warn('[StoryWasmAdapter] story_handle_chapter_select not available in WASM');
            return;
        }
        exports.story_handle_chapter_select();
        console.log('[StoryWasmAdapter] ✅ story_handle_chapter_select called');
    }

    /**
     * 设置玩家属性 (用于测试/初始化)
     */
    setPlayerAttribute(value: number): void {
        const exports = (this.wasmAdapter as any).exports;
        if (exports && typeof exports.story_set_player_attr === 'function') {
            exports.story_set_player_attr(value);
            console.log(`[StoryWasmAdapter] Player attribute set to ${value}`);
        }
    }

    /**
     * 获取玩家属性
     */
    getPlayerAttribute(): number {
        const exports = (this.wasmAdapter as any).exports;
        if (exports && typeof exports.story_get_player_attr === 'function') {
            return exports.story_get_player_attr();
        }
        return 0;
    }

    /**
     * 设置玩家金币
     */
    setPlayerGold(value: number): void {
        const exports = (this.wasmAdapter as any).exports;
        if (exports && typeof exports.story_set_player_gold === 'function') {
            exports.story_set_player_gold(value);
            console.log(`[StoryWasmAdapter] Player gold set to ${value}`);
        }
    }

    /**
     * 获取玩家金币
     */
    getPlayerGold(): number {
        const exports = (this.wasmAdapter as any).exports;
        if (exports && typeof exports.story_get_player_gold === 'function') {
            return exports.story_get_player_gold();
        }
        return 0;
    }

    /**
     * 获取 FSM 状态
     */
    getFSMState(): number {
        const exports = (this.wasmAdapter as any).exports;
        if (exports && typeof exports.story_get_fsm_state === 'function') {
            return exports.story_get_fsm_state();
        }
        return 0;
    }

    /**
     * 设置 FSM 状态
     */
    setFSMState(state: number): void {
        const exports = (this.wasmAdapter as any).exports;
        if (exports && typeof exports.story_set_fsm_state === 'function') {
            exports.story_set_fsm_state(state);
        }
    }

    /**
     * 转换到分支状态
     */
    transitionToBranching(): void {
        const exports = (this.wasmAdapter as any).exports;
        if (exports && typeof exports.story_transition_to_branching === 'function') {
            exports.story_transition_to_branching();
            console.log('[StoryWasmAdapter] ✅ FSM transitioned to S_BRANCHING');
        }
    }

    /**
     * 转换到等待支付状态
     */
    transitionToWaitPay(): void {
        const exports = (this.wasmAdapter as any).exports;
        if (exports && typeof exports.story_transition_to_wait_pay === 'function') {
            const before = this.getFSMState();
            exports.story_transition_to_wait_pay();
            const after = this.getFSMState();
            if (after === 4) {
                console.log('[StoryWasmAdapter] ✅ FSM transitioned to S_WAIT_PAY');
            } else {
                console.warn('[StoryWasmAdapter] transitionToWaitPay no-op (state guard?)', { before, after });
            }
        }
    }

    /**
     * 清空缓冲区
     */
    clearBuffers(): void {
        const exports = (this.wasmAdapter as any).exports;
        if (exports && typeof exports.story_clear_buffers === 'function') {
            exports.story_clear_buffers();
        }
    }
}
