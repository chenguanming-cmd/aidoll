// ============================================================================
// File: src/U3_api/P_2/A_Story.ts
// Description: [Req: B-030] 负责 P_2 加载流程中的数据获取。
// Logic: 隔离 Store 与 Mock 数据源。
// ============================================================================

import storyData from '@/U8_config/story_data.json';
import characterConfig from '@/U8_config/character_config.json';
import plotQuestionData from '@/U8_config/plot_question.json';
import optionsConfigData from '@/U8_config/options_config.json';
import rewardTypesData from '@/U8_config/reward_types.json';

// 模拟 API 网络延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const StoryApi = {
    /**
     * [API] 获取完整剧本配置数据
     * 调用方: S_2_1.initStoryData()
     */
    async fetchStoryConfig() {
        // 模拟请求延迟
        await delay(50); 
        
        return {
            story: storyData.story,
            chapters: storyData.chapters,
            characters: characterConfig,
            plotQuestions: plotQuestionData,
            optionsConfig: optionsConfigData,
            rewardTypes: rewardTypesData
        };
    },

    /**
     * [API] 根据包ID获取该包下的章节列表
     * 调用方: S_3_1.executeLoadingSequence()
     * 对应 FID: FID_P2_002 / FID_P2_005 的数据源需求
     */
    async fetchChaptersByPackId(packId: string) {
        await delay(30);
        const allChapters = storyData.chapters || [];
        
        // 模拟后端筛选逻辑
        return allChapters
            .filter((c: any) => c.subpackageId === packId)
            .sort((a: any, b: any) => a.id.localeCompare(b.id));
    }
};