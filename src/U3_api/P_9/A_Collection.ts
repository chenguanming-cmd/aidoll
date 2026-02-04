// ============================================================================
// File: src/U3_api/P_9/A_Collection.ts
// Description: [Req: B-222] P_9 收藏页数据接口
// Logic: 隔离 Store 与 Mock 数据源，符合 Component -> Store -> API 架构。
// ============================================================================

// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

// 模拟 API 网络延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export interface CollectionItemDTO {
  characterId: string;
  name: string;
  cardImage: string;
  scriptImage: string;
  videoImage: string;
  type: 'Card' | 'Script' | 'Video';
}

export const CollectionApi = {
    /**
     * [API] 根据筛选类型获取收藏列表
     * 对应 FID_P9_002 (响应数据), FID_P9_001 (请求参数 activeFilter)
     */
    async fetchCollection(filterType: 'Card' | 'Script' | 'Video'): Promise<CollectionItemDTO[]> {
        
        // ================= [START] 字段映射监控区域 =================
        // 1. 准备业务数据
        // 根据 FieldMapper.P_9 定义，filterType 对应 activeFilter
        const businessData = {
            activeFilter: filterType
        };

        // 2. 映射为 FID
        // 映射规则 P_9: activeFilter -> FID_P9_001
        const payload = mapToFid(businessData, FieldMapper.P_9);

        console.log(`[API] Fetching collection. Transmitting Payload:`, payload);
        // 预期输出: { "FID_P9_001": "Card" } (或 Script/Video)
        // ================= [END] 字段映射监控区域 ===================

        console.log(`[API] Fetching collection for type: ${filterType}`);
        await delay(500);

        // Mock Data Generation (严格保持不变)
        return Array.from({ length: 20 }, (_, i) => ({
            characterId: `${filterType.toLowerCase()}_${i + 1}`,
            name: `${filterType} Item ${i + 1}`,
            type: filterType,
            // Mock images based on type
            cardImage: filterType === 'Card' ? `/static/images/P_9/card_${i % 3}.png` : '',
            scriptImage: filterType === 'Script' ? `/static/images/P_9/script_${i % 3}.png` : '',
            videoImage: filterType === 'Video' ? `/static/images/P_9/video_${i % 3}.png` : ''
        }));
    },

    async fetchAllCollections(): Promise<CollectionItemDTO[]> {
        const [cards, scripts, videos] = await Promise.all([
            this.fetchCollection('Card'),
            this.fetchCollection('Script'),
            this.fetchCollection('Video'),
        ]);
        return [...cards, ...scripts, ...videos];
    },
};
