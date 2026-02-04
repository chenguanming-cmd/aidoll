import type { StoryChoiceResult, StoryPayResult } from './StorySerializer';
import { useStorySnapshotStore } from '@/U4_stores/S_Snapshot/StorySnapshotStore';
import { useS3_1Store } from '@/U4_stores/S_104/S_3_1';
import { appNavigate } from '@/U5_router/U5_router';

/**
 * Story Renderer (渲染器 - Poll Layer)
 * 职责：
 * 1. render_branch(): 根据选择结果播放特效
 * 2. 切换场景 (保证同帧完成)
 * 3. 更新 UI 状态
 */
export class StoryRenderer {
    /**
     * 渲染分支选择结果
     * @param result 选择结果 (来自 StorySerializer)
     * @param targetScriptId 目标剧本ID (可选，由业务逻辑决定)
     */
    static render_branch(result: StoryChoiceResult, targetScriptId?: string): void {
        console.log('[StoryRenderer] Rendering branch result:', result);

        if (result.success) {
            // ✅ 属性满足，执行跳转流程
            this.onChoiceSuccess(result, targetScriptId);
        } else {
            // ❌ 属性不足，显示错误提示
            this.onChoiceRejected(result);
        }
    }

    /**
     * 渲染费用确认结果
     * @param result 支付结果
     */
    static render_cost(result: StoryPayResult): void {
        console.log('[StoryRenderer] Rendering cost result:', result);

        if (result.ok) {
            // ✅ 支付成功，继续剧情
            this.showSuccessToast(`支付成功！当前余额: ${result.bal}`);
            // 剧情继续逻辑通常由 FSM 状态自动驱动，或者由业务层调用 next
        } else {
            // ❌ 余额不足，弹充值窗
            this.showErrorToast(`余额不足 (当前: ${result.bal})，请先充值`);
            this.showRechargePopup();
        }
    }

    /**
     * 处理成功选择
     */
    private static onChoiceSuccess(result: StoryChoiceResult, targetScriptId?: string): void {
        console.log('[StoryRenderer] Choice SUCCESS - Playing transition effect...');

        // 1. 播放特效 (过渡动画)
        this.playTransitionEffect();

        // 2. 显示奖励提示 (如果有 bonus)
        if (result.bonus && result.bonus.length > 0) {
            this.showBonusToast(result.bonus);
        }

        // 3. 切换场景 (同帧完成)
        // 使用 requestAnimationFrame 确保在下一帧渲染前完成状态更新
        requestAnimationFrame(() => {
            this.switchScene(targetScriptId || result.targetScriptId || 'NEXT_SCENE');
        });
    }

    /**
     * 处理拒绝选择
     */
    private static onChoiceRejected(result: StoryChoiceResult): void {
        console.warn('[StoryRenderer] Choice REJECTED:', result.message);

        // 显示错误提示 Toast
        this.showErrorToast(result.message || '属性不足，无法选择此选项');

        // FSM 保持在 S_Branching 状态 (不执行任何状态转换)
        // 实际 FSM 状态由 WASM层 或 StoryController 管理，这里不做额外操作
    }

    /**
     * 播放过渡特效
     * TODO: 集成实际的动画库 (如 GSAP, CSS Transitions)
     */
    private static playTransitionEffect(): void {
        console.log('[StoryRenderer] 🎬 Playing transition effect (fade-out → fade-in)...');

        // 临时实现：添加 CSS class 触发动画
        const sceneContainer = document.querySelector('.story-scene-container');
        if (sceneContainer) {
            sceneContainer.classList.add('scene-transition');

            // 动画结束后移除 class
            setTimeout(() => {
                sceneContainer.classList.remove('scene-transition');
            }, 500); // 假设动画时长 500ms
        }
    }

    /**
     * 切换场景 (同帧保证)
     */
    private static switchScene(targetScriptId: string): void {
        console.log(`[StoryRenderer] 🎬 Switching to scene: ${targetScriptId} (same-frame guarantee)`);

        const storyController = useS3_1Store();
        const snapshotStore = useStorySnapshotStore();

        // 更新快照 (同步更新，确保同帧完成)
        snapshotStore.updateSnapshot('STORY_BRANCH', {
            current_script: targetScriptId,
            timestamp: Date.now()
        });

        // 触发场景跳转 (调用 StoryController)
        storyController.startGame(targetScriptId);

        console.log('[StoryRenderer] ✅ Scene switched (completed in same frame)');
    }

    /**
     * 显示奖励 Toast
     */
    private static showBonusToast(bonus: number[]): void {
        const [gold = 0, exp = 0] = bonus;
        const message = `获得奖励: 金币+${gold}, 经验+${exp}`;

        console.log(`[StoryRenderer] 💰 ${message}`);
        this.createToast(message, 'success');
    }

    /**
     * 显示错误 Toast
     */
    private static showErrorToast(message: string): void {
        console.warn(`[StoryRenderer] ❌ ${message}`);
        this.createToast(message, 'error');
    }

    /**
     * 显示成功 Toast
     */
    private static showSuccessToast(message: string): void {
        console.log(`[StoryRenderer] ✅ ${message}`);
        this.createToast(message, 'success');
    }

    /**
     * 显示充值弹窗
     */
    private static showRechargePopup(): void {
        console.log('[StoryRenderer] 💳 Navigating to recharge page...');
        appNavigate('P_16');
    }

    /**
     * 创建 Toast 通知
     * TODO: 集成实际的 Toast 组件库 (如 Element Plus)
     */
    private static createToast(message: string, type: 'success' | 'error' = 'success'): void {
        // 临时实现：简单的 DOM Toast
        if (typeof window === 'undefined') return;

        const toast = document.createElement('div');
        toast.className = `story-toast story-toast-${type}`;
        toast.innerText = message;
        toast.style.cssText = `
            position: fixed;
            top: 20%;
            left: 50%;
            transform: translateX(-50%);
            padding: 12px 24px;
            background: ${type === 'success' ? 'rgba(76, 175, 80, 0.9)' : 'rgba(244, 67, 54, 0.9)'};
            color: white;
            border-radius: 8px;
            font-size: 16px;
            z-index: 10000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            animation: fadeInOut 2.5s ease-in-out;
        `;

        document.body.appendChild(toast);

        // 2.5秒后移除
        setTimeout(() => {
            if (toast.parentNode) {
                document.body.removeChild(toast);
            }
        }, 2500);
    }
}

// CSS 动画定义 (在全局样式中添加)
const style = document.createElement('style');
style.textContent = `
@keyframes fadeInOut {
    0% { opacity: 0; transform: translateX(-50%) translateY(-20px); }
    15% { opacity: 1; transform: translateX(-50%) translateY(0); }
    85% { opacity: 1; transform: translateX(-50%) translateY(0); }
    100% { opacity: 0; transform: translateX(-50%) translateY(-20px); }
}

.scene-transition {
    animation: sceneTransition 0.5s ease-in-out;
}

@keyframes sceneTransition {
    0% { opacity: 1; }
    50% { opacity: 0; }
    100% { opacity: 1; }
}
`;
if (typeof document !== 'undefined') {
    document.head.appendChild(style);
}
