import { defineStore } from 'pinia';
import { useS3_1Store } from './S_3_1'; // 剧情主控 Store
import { ScenarioApi } from '@/U3_api/P_5/A_Scenario'; // [Strict] 引入 API
import { appNavigate } from '@/U5_router/U5_router';

export const useS5_1Store = defineStore('S_5_1', {
  state: () => ({
    // [FID_P5_001] 剧本标题
    scriptTitle: '',
    
    // [FID_P5_002] 选中大幕标题
    selectedActTitle: '',
    
    // [FID_P5_003] 当前分支ID (用于C6)
    currentBranchId: 'default-branch',
    
    isLoading: false,
  }),

  actions: {
    // [Init] 初始化页面数据
    async initPageData() {
        this.isLoading = true;
        try {
            const data = await ScenarioApi.fetchCurrentScenarioInfo();
            this.scriptTitle = data.scriptTitle;
            this.selectedActTitle = data.selectedActTitle;
        } catch (error) {
            console.error('[S_5_1] Failed to init page data:', error);
        } finally {
            this.isLoading = false;
        }
    },

    // [Action] 开始剧情 (对应 Start 按钮)
    // 逻辑：API获取ID -> 调用 S3 Store 开始游戏
    async startScenario() {
      console.log(`[S_5_1] UI请求开始大幕: ${this.selectedActTitle}`);
      
      const startLineId = await ScenarioApi.getStartLineIdByActTitle(this.selectedActTitle);

      if (startLineId) {
          const s3Store = useS3_1Store();
          // S3 Store 负责处理跳转 P_2 (Loading) -> P_3 (Play)
          s3Store.startGame(startLineId);
      } else {
          console.warn(`[S_5_1] 未找到对应的 startLineId，无法开始剧情。`);
      }
    },

    // [Action] 重新选择 (对应 Reselect 按钮)
    reselect() {
      console.log('[S_5_1] UI请求返回大幕选择页 P_4');
      appNavigate('P_4');
    },

    // [Action] 从分支开始 (对应 Branch 按钮)
    startAtBranch() {
      console.log(`[S_5_1] UI请求从指定分镜开始: ${this.currentBranchId}`);
      // 示例：直接跳转测试 ID
      const s3Store = useS3_1Store();
      s3Store.startGame('A0100000101'); 
    },
  },
});