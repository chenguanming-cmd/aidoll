// 文件路径: src/U4_stores/S_106/S_99_8.ts
// (奖励提示)

import { defineStore } from 'pinia';

export const useS99_8Store = defineStore('S_99_8', {
  state: () => ({
    // [FID_P99_C34_001]
    visible: false,
    
    // [FID_P99_C34_002] 及其子属性
    rewardData: {
      title: 'Congratulation!',
      subtitle: '',
      level: '',
      description: '',
      imageUrl: '',
      animationUrl: ''
    }
  }),

  actions: {
    openRewardDialog(data: Partial<typeof useS99_8Store.prototype.rewardData>) {
      this.rewardData = { ...this.rewardData, ...data };
      this.visible = true;
    },
    
    closeRewardDialog() {
      this.visible = false;
    }
  }
});