import { useVoucherStore } from '@/U4_stores/S_Voucher/VoucherStore';
import { useStorySnapshotStore } from '@/U4_stores/S_Snapshot/StorySnapshotStore';

export class UnlockResponder {
    private static instance: UnlockResponder;

    private constructor() { }

    static getInstance(): UnlockResponder {
        if (!UnlockResponder.instance) {
            UnlockResponder.instance = new UnlockResponder();
        }
        return UnlockResponder.instance;
    }

    start() {
        const voucherStore = useVoucherStore();

        voucherStore.$subscribe((mutation, state) => {
            const lastVoucher = state.vouchers[state.vouchers.length - 1];
            if (lastVoucher && lastVoucher.header.domain === 'UNLOCK') {
                this.handleUnlockVoucher(lastVoucher);
            } else if (lastVoucher && lastVoucher.header.domain === 'UI_FEEDBACK') {
                this.handleFeedbackVoucher(lastVoucher);
            }
        });
    }

    private handleUnlockVoucher(voucher: any) {
        if (voucher.payload.event === 'VCH_UNLOCK_BATCH') {
            const unlockList = voucher.payload.unlock_list as string[];
            const snapshotStore = useStorySnapshotStore();

            // 更新 Store 中的 unlock_map
            const newMap = { ...snapshotStore.unlock_map };
            unlockList.forEach(id => {
                newMap[id] = true;
            });
            snapshotStore.unlock_map = newMap;

            console.log('[UnlockResponder] Unlocked chapters:', unlockList);
        }
    }

    private handleFeedbackVoucher(voucher: any) {
        if (voucher.payload.event === 'VCH_LOCK_HINT') {
            const target = voucher.payload.target;
            const hint = voucher.payload.hint_text;

            console.log(`[UnlockResponder] Lock hint for ${target}: ${hint}`);
            // 这里可以触发全局 Toast，或者更新 Store 让 UI 显示
            if (typeof window !== 'undefined') {
                // 简单的 Toast 模拟
                const toast = document.createElement('div');
                toast.innerText = `[锁定] ${hint}`;
                toast.style.position = 'fixed';
                toast.style.top = '20px';
                toast.style.left = '50%';
                toast.style.transform = 'translateX(-50%)';
                toast.style.background = 'rgba(0,0,0,0.7)';
                toast.style.color = 'white';
                toast.style.padding = '10px 20px';
                toast.style.borderRadius = '5px';
                toast.style.zIndex = '9999';
                document.body.appendChild(toast);
                setTimeout(() => document.body.removeChild(toast), 3000);
            }
        }
    }
}
