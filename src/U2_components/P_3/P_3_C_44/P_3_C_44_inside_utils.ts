// P_3_C_44_inside_utils.ts

import { computed } from 'vue';
import { P_3_C_44_inside_State as state } from './P_3_C_44_inside_State';

export function useText() {
  
  const containerClasses = computed(() => ['p-3-c-44-sr-window']);

  // 格式化 logic: "SR + options_config.json(feedbackValue换算成百分比)"
  const formattedFeedbackText = computed(() => {
    const val = state.feedbackValue || 0;
    // 假设 json 里是 0.15，转换成 15
    const percent = Math.round(val * 100);
    return `SR +${percent}%`;
  });

  // SVG 圆环进度计算 (保持不变)
  const circlePerimeter = 2 * Math.PI * 45; // r=45
  const circleDashArray = computed(() => `${circlePerimeter} ${circlePerimeter}`);
  const circleDashOffset = computed(() => {
    if (state.totalRounds <= 0) return 0;
    const progress = state.remainingRounds / state.totalRounds;
    return circlePerimeter * (1 - progress);
  });

  return { containerClasses, formattedFeedbackText, circleDashArray, circleDashOffset };
}