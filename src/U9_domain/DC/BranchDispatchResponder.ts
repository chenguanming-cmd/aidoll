import { useStorySnapshotStore } from '@/U4_stores/S_Snapshot/StorySnapshotStore';
import { useS3_1Store } from '@/U4_stores/S_104/S_3_1';
import { CommandExecutor } from '@/U9_domain/DC/core/CommandExecutor';

/**
 * 分发控制器响应器 (Branch Dispatch Responder) - Poll Layer
 * 职责：处理 VCH_BRANCH_SWITCH 指令，触发资源加载并更新快照
 * 工单：RESP_01 (RM_PACK) + RESP_03 (RM_SESSION)
 */
export class BranchDispatchResponder {
    /**
     * 处理分支切换指令 (由 CommandExecutor 调用)
     */
    static async handleBranchSwitch(payload: { newScriptId: string; packId: string; timelineReset: boolean; sessionId?: string }): Promise<void> {
        const { newScriptId, packId, timelineReset, sessionId = 'sess_01' } = payload;

        console.log('[BranchDispatchResponder] Handling VCH_BRANCH_SWITCH:', {
            newScriptId,
            packId,
            timelineReset
        });

        // 1. RESP_01: 触发资源包加载
        await this.loadResourcePack(packId);

        // 2. RESP_03: 更新会话快照
        this.updateSessionSnapshot(sessionId, newScriptId, timelineReset);
    }

    private static async loadResourcePack(packId: string): Promise<void> {
        try {
            const executor = CommandExecutor.getInstance();
            await executor.dispatch(`Load_${packId}`);
            console.log(`[BranchDispatchResponder] Pack loaded: ${packId}`);
        } catch (error) {
            console.error(`[BranchDispatchResponder] Pack load failed:`, error);
        }
    }

    private static updateSessionSnapshot(
        sessionId: string,
        newScriptId: string,
        timelineReset: boolean
    ): void {
        const snapshotStore = useStorySnapshotStore();

        const snapshot = {
            session_id: sessionId,
            current_script: newScriptId,
            play_stage: 'PLAYING',
            timeline_position: timelineReset ? 0 : undefined,
            timestamp: Date.now()
        };

        // 1. 更新快照存储
        snapshotStore.updateSnapshot('BRANCH_DISPATCH', snapshot);
        console.log('[BranchDispatchResponder] Snapshot updated:', snapshot);

        // 2. 触发剧情跳转
        const s31Store = useS3_1Store();
        s31Store.advanceStory(newScriptId);
    }
}
