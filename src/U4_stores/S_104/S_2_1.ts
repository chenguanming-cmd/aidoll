// 文件路径: src/U4_stores/S_104/S_2_1.ts

import { defineStore } from 'pinia';
import { useS3_1Store } from './S_3_1'; 
// [Arch Change] 引入 API 层，路径指向 P_2 下的 API
import { StoryApi } from '@/U3_api/P_2/A_Story'; 
import type { ICue, ICharacter, IChapter } from '@/U9_domain/D1_story_types';

export const useS2_1Store = defineStore('S_2_1', {
  state: () => ({
    // [Arch Change] 初始化为空对象/数组，等待 API 填充
    storyMap: {} as Record<string, ICue>,
    characterConfig: {} as Record<string, ICharacter>,
    chapters: [] as IChapter[],
    _chapterLinesMap: {} as Record<string, string[]>,
    plotQuestions: {} as Record<string, any>,
    optionsConfig: {} as Record<string, any>, 
    rewardTypes: {} as Record<string, any>,
    
    // 标记数据是否已加载
    isDataLoaded: false
  }),
  actions: {
      // [New Action] 初始化数据，替代原有的 State 直接赋值
      async initStoryData() {
          if (this.isDataLoaded) return;
          
          try {
              // 调用 API 获取数据
              const data = await StoryApi.fetchStoryConfig();
              
              // 填充 State
              this.storyMap = data.story as unknown as Record<string, ICue>;
              this.characterConfig = data.characters as Record<string, ICharacter>;
              this.chapters = data.chapters as IChapter[];
              this.plotQuestions = data.plotQuestions;
              this.optionsConfig = data.optionsConfig;
              this.rewardTypes = data.rewardTypes;
              
              this.isDataLoaded = true;
              console.log('[S_2_1] Story Data Initialized via API (src/U3_api/P_2/A_Story)');
          } catch (e) {
              console.error('[S_2_1] API Error: Failed to load story config', e);
          }
      }
    },
  getters: {
      mainChapters(state): IChapter[] {
        const chapters = state.chapters; 
        return chapters
          .filter(c => /^A\d{2}$/.test(c.id))
          .sort((a, b) => a.id.localeCompare(b.id)); 
      },
  
      currentCue(state): ICue | null {
          const storyController = useS3_1Store();
          if (!storyController.currentLineId) return null;
          return state.storyMap[storyController.currentLineId] ?? null;
      },

      progressState(state) {
        const storyController = useS3_1Store();
        const currentLineId = storyController.currentLineId;
        if (!currentLineId) return { chapterName: '加载中...', progress: 0 };

        // 兼容处理：确保 chapters 是数组
        const chapters = Array.isArray(state.chapters) ? state.chapters : [];
        const chapter = chapters.slice().sort((a, b) => b.id.length - a.id.length).find(c => currentLineId.startsWith(c.id));
        if (!chapter) return { chapterName: '未知章节', progress: 0 };
        
        // 构建缓存映射 (Lazy Build)
        if (Object.keys(state._chapterLinesMap).length === 0) {
            for (const lineId in state.storyMap) {
                const chap = chapters.slice().sort((a, b) => b.id.length - a.id.length).find(c => lineId.startsWith(c.id));
                if (chap) {
                    if (!state._chapterLinesMap[chap.id]) state._chapterLinesMap[chap.id] = [];
                    state._chapterLinesMap[chap.id].push(lineId);
                }
            }
        }

        const linesInChapter = state._chapterLinesMap[chapter.id];
        if (!linesInChapter) return { chapterName: chapter.title, progress: 0 };

        const currentIndex = linesInChapter.indexOf(currentLineId);
        const progress = Math.round(((currentIndex + 1) / linesInChapter.length) * 100);
        return { chapterName: chapter.title, progress };
    },
    
    getCueById: (state) => (lineId: string): ICue | null => state.storyMap[lineId] || null,
    
    // 获取角色信息
    getCharacterInfo: (state) => (characterId?: string): ICharacter | null => {
        if (!characterId || characterId === '/') return state.characterConfig['narrator'];
        return state.characterConfig[characterId] || null;
    },
    
    // 获取剧情问题配置
    getPlotQuestion: (state) => (lineId: string) => {
        return state.plotQuestions[lineId] || null;
    },

    // 获取 Hook 选项配置
    getHookOptionConfig: (state) => (lineId: string) => {
        if (!lineId) return null;
        
        // 1. 优先检查完全匹配 (例如 A0700000100)
        if (state.optionsConfig[lineId]) {
            return state.optionsConfig[lineId];
        }

        // 2. 检查是否是分镜的第一句 (例如 A0700000101 -> 尝试匹配 A0700000100)
        if (lineId.endsWith('1')) {
             const potentialHookId = lineId.slice(0, -1) + '0';
             if (state.optionsConfig[potentialHookId]) {
                 return state.optionsConfig[potentialHookId];
             }
        }
        
        return null;
    },

    // 获取当前行ID所属的包ID (subpackageId)
    getPackIdByLineId: (state) => (lineId: string): string | null => {
           if (!lineId) return null;
           const chapters = state.chapters;
           const chapter = chapters
               .slice()
               .sort((a, b) => b.id.length - a.id.length) 
               .find(c => lineId.startsWith(c.id));
           
           if (chapter && (chapter as any).subpackageId) {
               return (chapter as any).subpackageId;
           }
           return null;
       }
     }
});