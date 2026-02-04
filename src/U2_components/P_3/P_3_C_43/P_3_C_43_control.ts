// 文件路径: U2_components/P_3/P_3_C_43/P_3_C_43_control.ts
import { onMounted, watch } from 'vue';
import { addDropItem, processQueue } from './P_3_C_43_inside_utils';
import { getAutoRewardsByLineId, getOptionReward } from './P_3_C_43_U9_domain';
import { useS3_1Store } from '@/U4_stores/S_104';

export function useControl(props: any) {
  const storyStore = useS3_1Store();

  // 1. 监听自动剧情推进 (AutoResult)
  watch(
    () => storyStore.currentLineId,
    (newLineId) => {
      if (!newLineId) return;
      
      const rewards = getAutoRewardsByLineId(newLineId);
      if (rewards && rewards.length > 0) {
        console.log(`[P_3_C_43] 自动触发奖励: ${newLineId}`);
        rewards.forEach(reward => {
            if (reward.rewardId) addDropItem(reward.rewardId, reward.rewardAmount || 1);
        });
      }
    },
    { immediate: true }
  );

  // 2. 监听用户的主动选择 (手动 Option 触发)
  watch(
    () => storyStore.lastSelectedOption, 
    (selection) => {
        if (!selection || !selection.eventId || !selection.optionId) return;

        console.log(`[P_3_C_43] 检测到用户选择: ${selection.eventId} -> ${selection.optionId}`);
        
        const reward = getOptionReward(selection.eventId, selection.optionId);
        
        // 检查 rewardId 和 toast 是否存在 (对应 options_config.json)
        if (reward && reward.rewardId && reward.toast) {
            console.log(`[P_3_C_43] 触发手动选择奖励: ${reward.toast}`);
            addDropItem(reward.rewardId, reward.rewardAmount || 1);
        }
    },
    { deep: true }
  );

  onMounted(() => {
    processQueue().catch(err => console.error(err));
  });

  return { addDropItem };
}