import { defineStore } from 'pinia';
// [Strict] 引入 API
import { P7QueryAPI, P7Category, P7StoryList } from '@/U3_api/P_7/Story_card_list';
import { appNavigate } from '@/U5_router/U5_router';

export type FilterKey = 'all' | 'latest' | 'recent';

export const useS7_1Store = defineStore('S_7_1', {
  state: () => ({
    // [FID_P7_001] 当前选中的过滤器
    activeFilter: 'all' as FilterKey,

    // [FID_P7_002] 当前选中的分类ID
    activeCategory: 'cat_1' as string,

    // [FID_P7_003] 分类列表数据
    categories: [] as P7Category[],

    // [FID_P7_004] 剧情列表数据
    stories: {
        top: [],
        grid: [],
    } as P7StoryList,

    // [FID_P7_005] 加载状态
    isLoading: false,

    // 选中的剧本ID (用于跳转逻辑)
    selectedStoryId: null as string | null,
  }),

  actions: {
    // [Init] 初始化页面数据
    async initCatalog() {
        this.isLoading = true;
        try {
            // 并行加载分类和默认剧情
            const [cats, storyData] = await Promise.all([
                P7QueryAPI.fetchCategories(),
                P7QueryAPI.fetchStories({ 
                    filter: this.activeFilter,
                    categoryId: this.activeCategory 
                })
            ]);

            this.categories = cats;
            this.stories = storyData;

            // 默认选中第一个分类（如果没有预设）
            if (!this.activeCategory && this.categories.length > 0) {
                this.activeCategory = this.categories[0].id;
            }
        } catch (e) {
            console.error('[S_7_1] Init failed', e);
        } finally {
            this.isLoading = false;
        }
    },

    // [Action] 切换过滤器
    async setFilter(filter: FilterKey) {
        if (this.activeFilter === filter && !this.isLoading) return;

        this.activeFilter = filter;
        await this.refreshStories();
    },

    // [Action] 切换分类
    async setCategory(categoryId: string) {
        if (this.activeCategory === categoryId && !this.isLoading) return;

        this.activeCategory = categoryId;
        await this.refreshStories();
    },

    // [Internal] 刷新剧情数据
    async refreshStories() {
        this.isLoading = true;
        try {
            const data = await P7QueryAPI.fetchStories({ 
                filter: this.activeFilter,
                categoryId: this.activeCategory 
            });
            this.stories = data;
        } catch (e) {
            console.error('[S_7_1] Refresh failed', e);
            this.stories = { top: [], grid: [] };
        } finally {
            this.isLoading = false;
        }
    },

    // [Action] 进入剧本 (点击卡片)
    enterScenario(storyId: string) {
      this.selectedStoryId = storyId;
      console.log(`[S_7_1] Action: enterScenario -> 进入剧本 ${storyId}，跳转 P_2 加载页`);
      
      // 跳转 P_2 (Loading页)，P_2 会负责后续的资源加载
      appNavigate('P_2'); 
      // 注意: 这里假设 P_2 会读取 S_7_1.selectedStoryId 或者通过 query 参数传递
    },
  }
});