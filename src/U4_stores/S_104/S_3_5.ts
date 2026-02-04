import { defineStore } from 'pinia';
import { useS3_1Store } from './S_3_1'; // 导入主流程控制器

// 这个Store现在只负责把UI事件转发给控制器
export const useS3_5Store = defineStore('S_3_5', {
  actions: {
    // Action: chooseBranch
    // UI组件 (P_3_C_26~29) 会调用这个action
    chooseBranch(branchJumpId: string) {
      console.log(`[S_3_5] UI请求选择分支，跳转到: ${branchJumpId}`);
      
      // 直接调用主流程控制器的makeChoice方法
      const controller = useS3_1Store();
      controller.makeChoice(branchJumpId);
    },
  },
});