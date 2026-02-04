import { defineStore } from 'pinia';
// [Strict] 引入 API
import { CollectionApi, CollectionItemDTO } from '@/U3_api/P_9/A_Collection';
import { CollectionInputDC } from '@/U9_domain/DC/CollectionInputDC';

export type FilterType = 'Card' | 'Script' | 'Video';

export const useS9_1Store = defineStore('S_9_1', {
  state: () => ({
    // [FID_P9_001] 当前筛选类型
    activeFilter: 'Card' as FilterType,
    
    allCollectionItems: [] as CollectionItemDTO[],

    // [FID_P9_002] 收藏品列表
    collectionItems: [] as CollectionItemDTO[],
    
    // [FID_P9_003] 加载状态
    isLoading: false,
    
    error: null as string | null,
  }),

  actions: {
    // [Init] 初始化页面数据
    async initCollection() {
        if (this.allCollectionItems.length > 0) {
            this.applyActiveFilter();
            return;
        }
        await this.loadAllCollections();
    },

    // [Action] 设置筛选 (事件编号 60: setFavFilter)
    setFavFilter(filter: FilterType) {
        if (this.activeFilter === filter) return;
        this.activeFilter = filter;
        this.applyActiveFilter();
    },

    async loadAllCollections() {
        this.isLoading = true;
        this.error = null;
        try {
            this.allCollectionItems = await CollectionApi.fetchAllCollections();
            this.applyActiveFilter();
        } catch (e: any) {
            console.error('[S_9_1] Fetch failed', e);
            this.error = e.message || 'Failed to load collection';
            this.allCollectionItems = [];
            this.collectionItems = [];
        } finally {
            this.isLoading = false;
        }
    },

    applyActiveFilter() {
        const mask = this.activeFilter === 'Card' ? 1 : this.activeFilter === 'Script' ? 2 : 4;
        this.collectionItems = CollectionInputDC.dc_char_filter({ mask }, this.allCollectionItems);
    },
  }
});
