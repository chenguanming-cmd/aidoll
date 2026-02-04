import { useVoucherStore } from '@/U4_stores/S_Voucher/VoucherStore';
import { useSnapshotStore } from '@/U4_stores/S_Snapshot/SnapshotStore';
import { CommandExecutor } from '@/U9_domain/DC/core/CommandExecutor';

/**
 * 分发控制器响应器 (Branch Dispatch Responder) - Poll Layer
 * 职责：监听 VCH_BRANCH_SWITCH 凭证，触发资源加载并更新快照
 * 工单：RESP_01 (RM_PACK) + RESP_03 (RM_SESSION)
 */
export class BranchDispatchResponder {
    private static isListening = false;

    /**
     * 启动响应器
     */
    static start(): void {
        if (this.isListening) return;
        this.isListening = true;

        const voucherStore = useVoucherStore();

        // 监听 VCH_BRANCH_SWITCH 凭证
        voucherStore.$subscribe((mutation, state) => {
            const latestVoucher = state.vouchers[state.vouchers.length - 1];

            if (latestVoucher?.payload?.event === 'VCH_BRANCH_SWITCH') {
                this.handleBranchSwitch(latestVoucher.payload);
            }
        });

        console.log('[BranchDispatchResponder] Started listening to Voucher Stream...');
    }

    /**
     * 处理分支切换凭证
     */
    private static async handleBranchSwitch(payload: any): Promise<void> {
        const { new_script_id, pack_id, timeline_reset, session_id } = payload;

        console.log('[BranchDispatchResponder] Processing VCH_BRANCH_SWITCH:', {
            new_script_id,
            pack_id,
            timeline_reset
        });

        // 1. RESP_01: 触发资源包加载
        await this.loadResourcePack(pack_id);

        // 2. RESP_03: 监听会话状态变化并更新快照
        this.updateSessionSnapshot(session_id, new_script_id, timeline_reset);
    }

    /**
     * RESP_01: 加载资源包
     */
    private static async loadResourcePack(packId: string): Promise<void> {
        try {
            // 触发预加载系统
            const executor = CommandExecutor.getInstance();
            await executor.dispatch(`Load_${packId}`);

            console.log(`[BranchDispatchResponder] Pack loaded: ${packId}`);
        } catch (error) {
            console.error(`[BranchDispatchResponder] Pack load failed:`, error);
        }
    }

    /**
     * RESP_03: 更新会话快照
     */
    private static updateSessionSnapshot(
        sessionId: string,
        newScriptId: string,
        timelineReset: boolean
    ): void {
        const snapshotStore = useSnapshotStore();

        const snapshot = {
            session_id: sessionId,
            current_script: newScriptId,
            play_stage: 'PLAYING',
            timeline_position: timelineReset ? 0 : undefined,
            timestamp: Date.now()
        };

        // 更新快照存储
        snapshotStore.updateSnapshot('BRANCH_DISPATCH', snapshot);

        console.log('[BranchDispatchResponder] Snapshot updated:', snapshot);
    }
}
