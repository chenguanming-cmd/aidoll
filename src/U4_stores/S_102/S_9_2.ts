import { defineStore } from 'pinia';
import { appNavigate } from '@/U5_router/U5_router';

export const useS9_2Store = defineStore('S_9_2', {
  actions: {
    // [Action] 打开角色收藏详情 (事件编号 60: openFavRole)
    openFavRole(payload: { characterId: string; filterType: string }) {
        console.log(`[S_9_2] Navigating to P_10 for ${payload.characterId}`);
        // 跳转 P_10，携带参数
        appNavigate('P_10', { 
            characterId: payload.characterId, 
            type: payload.filterType 
        });
    }
  }
});