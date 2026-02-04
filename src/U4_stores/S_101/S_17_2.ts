// 文件路径: src/U4_stores/S_101/S_17_2.ts
import { defineStore } from 'pinia';

export const useS17_2Store = defineStore('S_17_2', {
  state: () => ({
    // [FID_P17_004] 权益弹窗可见性
    isBenefitsPopupVisible: false,
  }),

  actions: {
    showBenefits() {
      this.isBenefitsPopupVisible = true;
    },
    hideBenefits() {
      this.isBenefitsPopupVisible = false;
    }
  }
});