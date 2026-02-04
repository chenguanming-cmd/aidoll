// 文件路径: src/U4_stores/S_106/S_99_9.ts
// (普通事件)

import { defineStore } from 'pinia';

export const useS99_9Store = defineStore('S_99_9', {
  state: () => ({
    // [FID_P99_C42_001]
    visible: false,
    // [FID_P99_C42_002]
    description: '',
    // [FID_P99_C42_003]
    imageUrl: ''
  }),

  actions: {
    openCommonDialog(desc: string, img: string) {
      this.description = desc;
      this.imageUrl = img;
      this.visible = true;
    },
    
    closeCommonDialog() {
      this.visible = false;
    }
  }
});