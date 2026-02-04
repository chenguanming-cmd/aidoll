import { defineStore } from 'pinia';
// [Strict] 引入 API，绝对禁止在此处引入 JSON
import { SelectionApi } from '@/U3_api/P_4/A_Selection'; 
import { appNavigate } from '@/U5_router/U5_router';

export const useS4_1Store = defineStore('S_4_1', {
  state: () => ({
    // [FID_P4_005] 页面加载状态
    isLoading: true,
    
    // [FID_P4_001] 剧本标题
    scriptTitle: '',
    
    // [FID_P4_002] 角色数据集
    characterSets: [] as any[],
    
    // [FID_P4_003] 当前选中的索引 (Core State)
    currentIndex: 0
  }),

  getters: {
    // [FID_P4_004] 计算当前 Act 标题 (Component -> Store -> Computed)
    currentActTitle(state): string {
        if (state.characterSets.length > 0 && state.characterSets[state.currentIndex]) {
            return state.characterSets[state.currentIndex].actTitle;
        }
        return '';
    },
    
    // 辅助 Getter：控制左翻页按钮状态
    canGoPrev(state): boolean {
        return state.currentIndex > 0;
    },
    
    // 辅助 Getter：控制右翻页按钮状态
    canGoNext(state): boolean {
        return state.characterSets.length > 0 && state.currentIndex < state.characterSets.length - 1;
    },

    // 辅助 Getter：获取当前完整选中的对象
    currentSelectionData(state): any {
        return state.characterSets[state.currentIndex] || null;
    }
  },

  actions: {
    // [Init] 初始化数据 (Call API)
    async initData() {
        this.isLoading = true;
        try {
            // Component -> Store -> API
            const data = await SelectionApi.fetchSelectionConfig();
            this.scriptTitle = data.scriptTitle;
            this.characterSets = data.characterSets;
            this.currentIndex = 0; // 重置索引
        } catch (error) {
            console.error('[S_4_1] Failed to init data:', error);
        } finally {
            this.isLoading = false;
        }
    },

    // [Logic] 左翻页逻辑
    prevCharacter() {
        if (this.canGoPrev) {
            this.currentIndex--;
        }
    },

    // [Logic] 右翻页逻辑
    nextCharacter() {
        if (this.canGoNext) {
            this.currentIndex++;
        }
    },

    // [Logic] 确认选择并跳转
    // 对应 FID_P4_C12_002
    async confirmSelection() {
        const selected = this.currentSelectionData;
        if (!selected) return;

        // 组装业务数据
        const payload = {
            scriptTitle: this.scriptTitle,
            selectedAct: selected
        };

        // (可选) 调用 API 保存选择
        // await SelectionApi.submitSelection(payload);
        
        console.log('[S_4_1] Storing selection and navigating...', payload);

        // 如果有全局 UserStore，可以在这里 sync 数据
        // const userStore = useUserStore();
        // userStore.updateSelection(payload);

        // 跳转下一页 (假设为 P_5)
        appNavigate('P_5'); 
    }
  }
});