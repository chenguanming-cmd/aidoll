// 文件路径: P_3_C_44_control.ts
import { onMounted, watch } from 'vue';
import { P_3_C_44_inside_State as state } from './P_3_C_44_inside_State';
import { P_3_C_44_U3_api } from './P_3_C_44_U3_api';
import { useS3_1Store } from '@/U4_stores/S_104';

export function useControl() {
  const storyStore = useS3_1Store();

  const openWindow = (configData: any) => {
    state.isVisible = true;
    state.remainingRounds = 1; 
    state.totalRounds = 1;
    state.rewardAmount = configData.rewardAmount ? String(configData.rewardAmount) : 'BONUS';
    state.feedbackValue = configData.feedbackValue || 0;
  };

  const closeWindow = () => {
    state.isVisible = false;
  };

  onMounted(() => {
    // 1. 监听自动剧情
    watch(() => storyStore.currentLineId, (newLineId) => {
        if (!newLineId) { closeWindow(); return; }
        
        const autoConfig = P_3_C_44_U3_api.checkAutoSR(newLineId);
        if (autoConfig) {
            openWindow(autoConfig);
        } else {
            // 简单逻辑：离开节点即关闭
            closeWindow();
        }
    });

    // 2. 监听手动选择
    watch(() => storyStore.lastSelectedOption, (selection) => {
        if (!selection) return;
        
        const optConfig = P_3_C_44_U3_api.checkOptionSR(selection.eventId, selection.optionId);
        if (optConfig) {
            console.log('[P_3_C_44] 选项触发 SR 窗口');
            openWindow(optConfig);
        }
    }, { deep: true });
  });
}