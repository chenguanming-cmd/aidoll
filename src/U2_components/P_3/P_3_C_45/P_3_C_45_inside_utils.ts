import { computed } from 'vue';
import { state } from './P_3_C_45_inside_State';

export function useFeedbackUtils() {
  
  // 格式化显示的文本：例如 "好感度 +1" 或 "紧张度 -5"
  const feedbackDisplay = computed(() => {
    const item = state.currentFeedback;
    if (!item) return '';
    
    // 如果值大于0，添加 '+' 前缀；如果小于0，本身自带 '-'
    const sign = item.value > 0 ? '+' : '';
    return `${item.type} ${sign}${item.value}`;
  });

  return { feedbackDisplay };
}