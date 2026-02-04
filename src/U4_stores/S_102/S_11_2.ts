import { defineStore } from 'pinia';
import { IShareData } from '@/U2_components/P_11/P_11_C_12/P_11_C_12_inside_Obj';
// 假设分享数据也通过 API 获取，这里简单模拟
// 实际应引入 src/U3_api/P_11/A_Share.ts (如果需要的话)

export const useS11_2Store = defineStore('S_11_2', {
  state: () => ({
    // [FID_P11_003] 分享弹窗全局状态
    isSharePopupVisible: false,
    shareData: {
        imageUrl: '',
        qrCodeUrl: '',
        shareUrl: '',
        rewardText: '',
    } as IShareData,
  }),

  actions: {
    // [Action] 打开分享弹窗
    openSharePopup() {
        // 这里可以调用 API 获取分享链接等
        this.shareData = {
            imageUrl: 'https://placehold.co/300x450/682958/ffffff?text=Rare+Item',
            qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=example',
            shareUrl: 'https://example.com/share',
            rewardText: '分享得奖励'
        };
        this.isSharePopupVisible = true;
    },

    closeSharePopup() {
        this.isSharePopupVisible = false;
    }
  }
});