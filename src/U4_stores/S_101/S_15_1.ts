import { defineStore } from 'pinia';
// 引用 API 层 (请确保 API 文件已在 src/U3_api/P_15/A_Consumption.ts 创建)
import { API_GetConsumptionRecords, IConsumptionRecord } from '@/U3_api/P_15/A_Consumption';

export const useS15_1Store = defineStore('S_15_1', {
  state: () => ({
    // [FID_P15_001] 消费记录列表数据
    records: [] as IConsumptionRecord[],
    
    // [FID_P15_002] 页面加载状态
    isLoading: false,
    
    // [FID_P15_003] 错误状态信息
    error: null as string | null,
  }),

  actions: {
    /**
     * 加载消费记录
     * 调用 U3_api 层获取数据，并更新 State
     */
    async loadRecords() {
      this.isLoading = true;
      this.error = null;
      try {
        console.log('[S_15_1] Calling API to fetch records...');
        // 调用 API 层
        const data = await API_GetConsumptionRecords();
        this.records = data;
        console.log('[S_15_1] Records loaded successfully:', data.length);
      } catch (e: any) {
        this.error = e.message || 'An unknown error occurred.';
        console.error('[S_15_1] Load Records Error:', e);
      } finally {
        this.isLoading = false;
      }
    }
  }
});