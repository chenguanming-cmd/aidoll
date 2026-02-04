// P_3_C_44_inside_State.ts
import { reactive } from 'vue';

export const P_3_C_44_inside_State = reactive({
  isVisible: false,       // 是否显示
  
  // 业务数据 (来自 options_config.json)
  rewardAmount: '0',      // 对应 json 中的 rewardAmount
  feedbackValue: 0,       // 对应 json 中的 feedbackValue (小数)
  
  // 倒计时逻辑
  remainingRounds: 0,
  totalRounds: 1,
});