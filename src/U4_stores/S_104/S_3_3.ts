import { defineStore } from 'pinia';
// 【核心修改 1：导入 UI 状态 Store】
import { useS104_UIStateStore } from './S_104_uiState'; 

export const useS3_3Store = defineStore('S_3_3', {
  state: () => ({
    isChapterScrollOpen: false, // P_3_C_33/34 的显示现在由 S_104_uiState.ts 控制，这个状态可以保留作为 S_3_3 内部逻辑使用
    selectedChapterId: null as string | null,
    lockWarning: '',
  }),
  getters: {
    getChapterScrollOpen: (state) => state.isChapterScrollOpen,
    getSelectedChapter: (state) => state.selectedChapterId,
    getLockWarning: (state) => state.lockWarning,
  },
  actions: {
    // 【核心修改 2：修改 openChapterScroll Action】
    openChapterScroll(isOpen: boolean) {
      // 步骤 1: 保持 S_3_3 内部状态的同步
      this.isChapterScrollOpen = isOpen; 
      
      // 步骤 2: 调用 UI 状态 Store 的 Action 来控制 P_3_C_33/34 的可见性
      const uiStateStore = useS104_UIStateStore();
      uiStateStore.setChapterSelectionVisible(isOpen);
      
      console.log(`[S_3_3] openChapterScroll called, isOpen: ${isOpen}. UI State updated.`);
    },
    confirmChapter(chapterId: string) {
      this.selectedChapterId = chapterId;
      // 调用 Domain 控制器开始加载新章节
      // storyController.loadChapter(chapterId);\
    },
    showLockWarn(message: string) {
      this.lockWarning = message;
    },
    hideLockWarn() {
      this.lockWarning = '';
    }
  },
});