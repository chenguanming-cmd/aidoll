import { defineStore } from 'pinia';
import { appNavigate } from '@/U5_router/U5_router';

export const useS10_2Store = defineStore('S_10_2', {
  actions: {
    // [Action] 打开展示页 (事件编号 61: openShowcase)
    openShowcase(payload: { itemId: string; fromType: string }) {
        console.log(`[S_10_2] Navigating to P_11 for item: ${payload.itemId}`);
        appNavigate('P_11', { 
            itemId: payload.itemId,
            fromType: payload.fromType 
        });
    }
  }
});