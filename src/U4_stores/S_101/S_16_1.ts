// 文件路径: src/U4_stores/S_101/S_16_1.ts
import { defineStore } from 'pinia';
import { API_GetProductPackages, IPackageAPI } from '@/U3_api/P_16/A_Packages';
import { API_ProcessPayment } from '@/U3_api/P_16/A_Payment';
import { PayInputDC } from '@/U9_domain/DC/PayInputDC';

export const useS16_1Store = defineStore('S_16_1', {
  state: () => ({
    // [FID_P16_001] 钻石套餐列表数据
    packages: [] as IPackageAPI[],
    
    // [FID_P16_002] 当前选中的套餐ID
    selectedPackageId: null as string | null,
    
    // [FID_P16_003] 页面加载状态
    isLoading: false,
    
    // [FID_P16_004] 错误信息
    error: null as string | null,

    // 购买按钮 Loading 状态
    isPurchasing: false
  }),

  actions: {
    // 初始化加载套餐 (对应 B-290)
    async loadPackages() {
      this.isLoading = true;
      this.error = null;
      try {
        const data = await API_GetProductPackages();
        this.packages = data;
        // 默认选中第一个
        if (data.length > 0 && !this.selectedPackageId) {
          this.selectedPackageId = data[0].id;
        }
      } catch (e: any) {
        this.error = e.message || 'Failed to fetch packages';
        console.error('[Store] Load Packages Error:', e);
      } finally {
        this.isLoading = false;
      }
    },

    // [事件编号 100] 选中套餐 (对应 B-291)
    selectPackage(id: string) {
      this.selectedPackageId = id;
    },

    // [事件编号 100] 购买流程 (对应 B-299)
    async purchasePackage(packageId: string) {
      if (!packageId) return;
      
      this.isPurchasing = true;
      const startedAt = Date.now();
      try {
        // 模拟获取用户ID (实际应从 UserStore 获取)
        const userId = 'user_current'; 
        const result = await API_ProcessPayment(packageId, userId);
        
        if (result.success) {
            console.log('[Store] Purchase Successful:', result.transactionId);
            const pkg = this.packages.find(p => p.id === packageId);
            const diamonds = Number(pkg?.diamondAmount ?? 0);
            await PayInputDC.dc_pay_callback({
              sku: packageId,
              transactionId: result.transactionId,
              diamonds,
              startedAt,
              paidAt: Date.now(),
            });
            return true;
        }
        return false;
      } catch (error) {
          console.error('[Store] Purchase Failed:', error);
          return false;
      } finally {
          this.isPurchasing = false;
      }
    }
  }
});
