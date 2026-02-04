import { defineStore } from 'pinia';
import { useVoucherStore } from '@/U4_stores/S_Voucher/VoucherStore';

export interface StorySnapshot {
    text: string;
    charId: number;
    state: number; // 0: Playing, 1: Branching, 2: Waiting
    currentPtr: number;
    currentScript: string;
    lastUpdated: number;
    unlock_map: Record<string, boolean>;
}

export const useStorySnapshotStore = defineStore('StorySnapshotStore', {
    state: (): StorySnapshot => ({
        text: '',
        charId: 0,
        state: 0,
        currentPtr: 0,
        currentScript: '',
        lastUpdated: 0,
        unlock_map: {},
    }),

    actions: {
        /**
         * 启动快照同步
         * 监听 VoucherStore 的变化，实时计算最新状态
         */
        startSync() {
            const voucherStore = useVoucherStore();

            voucherStore.$subscribe((mutation, state) => {
                const lastVoucher = state.vouchers[state.vouchers.length - 1];
                if (lastVoucher && lastVoucher.header.domain === 'STORY') {
                    this.applyVoucher(lastVoucher);
                }
            });
        },

        /**
         * 应用凭证到快照 (Reducer)
         */
        applyVoucher(voucher: any) {
            // 模拟从 Voucher Payload 中提取数据
            // 在实际系统中，这里会根据 Voucher 类型进行不同的处理
            if (voucher.payload.type === 'V_FRAME_DATA') {
                this.text = voucher.payload.text || '';
                this.charId = voucher.payload.char_id || 0;
                this.state = voucher.payload.next_state || 0;
                this.currentPtr = voucher.payload.current_ptr || 0;
                this.lastUpdated = Date.now();
                console.log('[StorySnapshotStore] State updated:', this.text);
            }
        },

        /**
         * 直接更新快照 (用于分支跳转等场景)
         */
        updateSnapshot(domain: string, snapshot: any) {
            console.log(`[StorySnapshotStore] Manual update from ${domain}:`, snapshot);
            
            // 通用更新逻辑
            if (snapshot.text !== undefined) this.text = snapshot.text;
            if (snapshot.speakerType !== undefined) this.speakerType = snapshot.speakerType;
            if (snapshot.charId !== undefined) this.charId = snapshot.charId;
            if (snapshot.state !== undefined) this.state = snapshot.state;
            if (snapshot.currentPtr !== undefined) this.currentPtr = snapshot.currentPtr;
            if (snapshot.timestamp) this.lastUpdated = snapshot.timestamp;

            if (domain === 'BRANCH_DISPATCH') {
                this.currentScript = snapshot.current_script;
                this.lastUpdated = snapshot.timestamp;

                // 注意：这里可能需要触发 S_3_1 的跳转
                // 但为了避免循环依赖，我们建议通过事件或让 Responder 处理
            }
        }
    }
});
