import { defineStore } from 'pinia';
import { useS12_2Store } from './S_12_2';
import { UserProfileApi, AvatarItemDTO } from '@/U3_api/P_12/A_UserProfile';

export const useS12_3Store = defineStore('S_12_3', {
  actions: {
    // [Action] 购买头像 (事件编号 70: buyAvatar)
    async buyAvatar(avatar: AvatarItemDTO) {
        if (!avatar.priceData) return;
        
        const confirmMsg = `Purchase for ${avatar.priceData.amount} ${avatar.priceData.currency}?`;
        if (!window.confirm(confirmMsg)) return; // 实际应调用自定义弹窗组件

        try {
            const res = await UserProfileApi.purchaseAvatar(avatar.id);
            if (res.success) {
                // 更新 S_12_2 中的数据状态 (变为已购买)
                const s12_2 = useS12_2Store();
                const target = s12_2.allAvatars.store.find(item => item.id === avatar.id);
                if (target) {
                    target.isPurchased = true;
                }
                alert('Purchase Successful!');
            }
        } catch (e) {
            console.error('[S_12_3] Purchase failed', e);
        }
    }
  }
});