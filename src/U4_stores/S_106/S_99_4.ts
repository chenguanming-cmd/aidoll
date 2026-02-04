// 文件路径: src/U4_stores/S_106/S_99_4.ts
// (解锁提示)

import { defineStore } from 'pinia';

export const useS99_4Store = defineStore('S_99_4', {
  state: () => ({
    // [FID_P99_C20_001]
    visible: false,
    // [FID_P99_C20_002]
    title: '',
    // [FID_P99_C20_003]
    buttonText: '',
    // [FID_P99_C20_004]
    imageUrl: '',
    
    // 解锁类型：会员 / 剧情
    unlockType: 'membership' as 'membership' | 'story'
  }),

  actions: {
    openUnlockDialog(type: 'membership' | 'story') {
      this.unlockType = type;
      this.visible = true;
      
      if (type === 'membership') {
        this.title = 'Upgrade to unlock';
        this.buttonText = 'Upgrade';
        // 使用相对路径，确保静态资源存在
        this.imageUrl = '/static/images/P_99/P_99_C_23.png';
      } else {
        this.title = 'Please unlock the story first';
        this.buttonText = 'Sweet Travel';
        this.imageUrl = '/static/images/P_99/P_99_C_23_1.png';
      }
    },

    closeUnlockDialog() {
      this.visible = false;
    }
  }
});