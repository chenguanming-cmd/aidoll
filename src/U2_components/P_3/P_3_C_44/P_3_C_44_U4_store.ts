// P_3_C_44_U4_store.ts

import { computed } from 'vue';
// 引入项目中的真实 Store
import { useS3_1Store } from '@/U4_stores/S_104';

export const P_3_C_44_U4_store = {
  // 获取当前剧情状态的响应式对象
  get state() {
    const storyController = useS3_1Store();
    
    // 获取当前的 LineID (例如 "S9_R5400_L1")
    const currentLineId = storyController.currentLineId || '';
    
    // 解析节点信息
    let currentNode = '';
    let currentSubState = '';
    
    // 简单的解析逻辑，根据 ID 字符串判断
    if (currentLineId.includes('S9')) currentNode = 'S9';
    if (currentLineId.includes('R5400')) currentSubState = 'R5400';

    return {
      currentLineId,   // 传递完整 ID 用于 API 查找数据
      currentNode,
      currentSubState,
      // 暂时硬编码回合数，如果项目有 useS2_1Store().currentRound 可替换此处
      currentRound: 1 
    };
  }
};