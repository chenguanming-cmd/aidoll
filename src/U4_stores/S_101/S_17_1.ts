// 文件路径: src/U4_stores/S_101/S_17_1.ts
import { defineStore } from 'pinia';
import { API_GetMembershipPackages, API_ProcessMembershipPayment, IMembershipDataAPI } from '@/U3_api/P_17/A_Membership';

export const useS17_1Store = defineStore('S_17_1', {
  state: () => ({
    // [FID_P17_001] 金卡会员数据
    goldMembership: null as IMembershipDataAPI | null,
    
    // [FID_P17_002] 银卡会员数据
    silverMembership: null as IMembershipDataAPI | null,
    
    // [FID_P17_003] 当前选中的套餐ID
    selectedMembershipId: null as string | null,

    isLoading: false,
    isPurchasing: false,
    error: null as string | null
  }),

  getters: {
    // 辅助 Getter：获取当前选中的套餐对象
    selectedPackage(state): IMembershipDataAPI | null {
      if (!state.selectedMembershipId) return null;
      if (state.goldMembership?.id === state.selectedMembershipId) return state.goldMembership;
      if (state.silverMembership?.id === state.selectedMembershipId) return state.silverMembership;
      return null;
    }
  },

  actions: {
    // 加载套餐数据
    async loadMemberships() {
      this.isLoading = true;
      try {
        const data = await API_GetMembershipPackages();
        this.goldMembership = data.gold;
        this.silverMembership = data.silver;
        
        // 默认选中金卡
        if (!this.selectedMembershipId && this.goldMembership) {
          this.selectedMembershipId = this.goldMembership.id;
        }
      } catch (e: any) {
        console.error('[Store S_17_1] Load Error:', e);
        this.error = 'Failed to load memberships';
      } finally {
        this.isLoading = false;
      }
    },

    // 选中套餐
    selectMembership(id: string) {
      this.selectedMembershipId = id;
    },

    // 购买流程
    async purchaseMembership() {
      const pkg = this.selectedPackage;
      if (!pkg) {
        console.warn('No membership selected');
        return;
      }

      this.isPurchasing = true;
      try {
        const result = await API_ProcessMembershipPayment(pkg.id, pkg.price);
        if (result.success) {
          console.log(`[Store S_17_1] Purchase Success: ${pkg.name}, TransID: ${result.transactionId}`);
          // 这里可以触发全局弹窗或跳转
          alert(`Successfully purchased ${pkg.name}!`);
        } else {
          alert('Payment failed.');
        }
      } catch (e) {
        console.error(e);
        alert('Payment error occurred.');
      } finally {
        this.isPurchasing = false;
      }
    }
  }
});