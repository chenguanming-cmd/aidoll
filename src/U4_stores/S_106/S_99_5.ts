// 文件路径: src/U4_stores/S_106/S_99_5.ts
// (钻石不足)

import { defineStore } from 'pinia';

export const useS99_5Store = defineStore('S_99_5', {
  state: () => ({
    // [FID_P99_C24_001]
    visible: false
  }),

  actions: {
    openLowDiamondDialog() {
      this.visible = true;
    },
    closeLowDiamondDialog() {
      this.visible = false;
    }
  }
});
