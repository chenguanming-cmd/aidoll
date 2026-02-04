import { useStorySnapshotStore } from '@/U4_stores/S_Snapshot/StorySnapshotStore';
import { useS104_UIStateStore } from '@/U4_stores/S_104/S_104_uiState';

export interface BranchResult {
    success: boolean;
    bonus: number[];
    targetSceneId: string;
}

/**
 * Story Render Domain Controller (Poll Layer)
 * 职责：轮询或监听快照变化，驱动 UI 组件更新
 */
export class StoryRenderDC {
    private static typingTimer: any = null;
    private static typingSession = 0;

    /**
     * 渲染分支选择结果 (Renderer)
     */
    static render_branch(result: BranchResult): void {
        console.log('[StoryRenderDC] Rendering branch result:', result);
        
        // 1. 播放特效
        // TODO: Play Particle Effect or Transition
        if (result.success) {
            // playSuccessEffect();
        } else {
            // playFailureEffect();
        }

        // 2. 切换场景 (Logic is handled by StoryController/StoryMachine, Render DC just handles visuals)
        // In this architecture, Render DC reacts to state changes. 
        // But the prompt says "render_branch()" in the result column.
        // It might mean "visualize the consequence".
    }

    /**
     * 执行剧情渲染
     * 实际上是通过订阅 SnapshotStore 来驱动 UI
     */
    static render_story(): void {
        const snapshotStore = useStorySnapshotStore();
        const uiStore = useS104_UIStateStore();

        // 启动同步
        snapshotStore.startSync();

        // 监听快照变化并投影到 UI Store
        snapshotStore.$subscribe((mutation, state) => {
            console.log('[StoryRenderDC] Projecting snapshot to UI...');

            const target =
                state.speakerType === 'player'
                    ? 'player'
                    : state.speakerType === 'narrator'
                    ? 'narrator'
                    : 'heroine';
            StoryRenderDC.startTypewriter(uiStore, target as 'player' | 'narrator' | 'heroine', String(state.text ?? ''));

            // 2. 更新状态机相关的 UI 显隐
            // 如果是 Branching 状态，显示选项层
            uiStore.playerChoice.visible = (state.state === 1);

            // 3. 更新立绘 (根据 charId)
            // uiStore.storyImage.src = `/static/images/char_${state.charId}.png`;
        });
    }

    private static stopTypewriter(): void {
        if (StoryRenderDC.typingTimer) {
            clearTimeout(StoryRenderDC.typingTimer);
            StoryRenderDC.typingTimer = null;
        }
    }

    private static startTypewriter(
        uiStore: ReturnType<typeof useS104_UIStateStore>,
        target: 'player' | 'narrator' | 'heroine',
        fullText: string
    ): void {
        StoryRenderDC.stopTypewriter();
        const session = ++StoryRenderDC.typingSession;
        const len = fullText.length;
        let i = 0;

        const step = () => {
            if (StoryRenderDC.typingSession !== session) return;
            const s = fullText.slice(0, i + 1);
            if (target === 'player') {
                uiStore.playerDialogue.visible = true;
                uiStore.playerDialogue.dialogue.text = s;
                uiStore.heroineDialogue.visible = false;
                uiStore.narratorDialogue.visible = false;
            } else if (target === 'narrator') {
                uiStore.narratorDialogue.visible = true;
                uiStore.narratorDialogue.text = s;
                uiStore.heroineDialogue.visible = false;
                uiStore.playerDialogue.visible = false;
            } else {
                uiStore.heroineDialogue.visible = true;
                uiStore.heroineDialogue.dialogue.text = s;
                uiStore.playerDialogue.visible = false;
                uiStore.narratorDialogue.visible = false;
            }
            i++;
            if (i < len) {
                StoryRenderDC.typingTimer = setTimeout(step, 28);
            } else {
                StoryRenderDC.stopTypewriter();
            }
        };
        step();
    }
}
