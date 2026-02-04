// 文件路径: src/U4_stores/S_106/S_99_6.ts
// (全局搜索)

import { defineStore } from 'pinia';
import { API_GlobalSearch } from '@/U3_api/P_99/A_Common';

export const useS99_6Store = defineStore('S_99_6', {
  state: () => ({
    // [FID_P99_C28_001]
    searchKeyword: '',
    searchResults: [] as any[]
  }),

  actions: {
    setSearchKeyword(val: string) {
      this.searchKeyword = val;
    },
    
    async runSearch() {
      if (!this.searchKeyword.trim()) return;
      try {
        this.searchResults = await API_GlobalSearch(this.searchKeyword);
        console.log('[Store S_99_6] Search results:', this.searchResults);
      } catch (error) {
        console.error('[Store S_99_6] Search failed', error);
      }
    }
  }
});