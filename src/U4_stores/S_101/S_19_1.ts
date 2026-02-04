import { defineStore } from 'pinia';
import { API_GetShareData, API_ShareToPlatform, IShareDataAPI } from '@/U3_api/P_19/A_Share';

export const useS19_1Store = defineStore('S_19_1', {
  state: () => ({
    // [FID_P19_C1_001]
    shareData: {
      imageUrl: '',
      qrCodeUrl: '',
      shareUrl: '',
      rewardText: '', 
    } as IShareDataAPI,
    // [FID_P19_C6_001]
    shareOpen: false,
    // [FID_P19_C7_002]
    copyState: false,
  }),

  actions: {
    async initShareData(data: IShareDataAPI) {
      this.shareData = await API_GetShareData(data);
      this.shareOpen = true;
    },

    closeShare() {
      this.shareOpen = false;
    },

    // [修复] 健壮的复制逻辑
    async copyLink() {
      if (!this.shareData.shareUrl) return;
      
      const triggerSuccess = () => {
        this.copyState = true;
        console.log('[Store] Link copied!');
        setTimeout(() => { this.copyState = false; }, 2000);
      };

      try {
        // 优先尝试标准 API
        await navigator.clipboard.writeText(this.shareData.shareUrl);
        triggerSuccess();
      } catch (err) {
        console.warn('[Store] Clipboard API failed, trying fallback:', err);
        // 降级方案
        try {
          const textArea = document.createElement("textarea");
          textArea.value = this.shareData.shareUrl;
          textArea.style.position = "fixed"; // 避免页面滚动
          textArea.style.opacity = "0";
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          
          const successful = document.execCommand('copy');
          document.body.removeChild(textArea);
          
          if (successful) triggerSuccess();
          else console.error('[Store] Fallback copy failed.');
        } catch (fallbackErr) {
          console.error('[Store] All copy methods failed:', fallbackErr);
        }
      }
    },

    async shareFacebook() {
      await API_ShareToPlatform('Facebook', this.shareData.shareUrl);
    },
    async shareTwitter() {
      await API_ShareToPlatform('Twitter', this.shareData.shareUrl);
    },
    async shareWhatsApp() {
      await API_ShareToPlatform('WhatsApp', this.shareData.shareUrl);
    }
  }
});
