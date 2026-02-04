// ============================================================================
// File: src/U3_api/P_10/A_CollectionDetail.ts
// Description: [Req: B-230, B-238] P_10 角色收藏详情页数据接口
// Logic: 隔离 Store 与 Mock 数据源。
// ============================================================================

// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

// 模拟 API 网络延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export interface CollectionItemDTO {
  id: string;
  name: string;
  level: number; // 对应 rarity / stars
  imageUrl: string;
  [key: string]: any;
}

export interface CollectionResponse {
  characterName: string;
  items: CollectionItemDTO[];
}

export const CollectionDetailApi = {
    /**
     * [API] 获取特定角色、特定类型、特定稀有度的收藏品列表
     * 对应 FID: FID_P10_001 (pageContext), FID_P10_003 (activeRarityFilter)
     */
    async fetchDetail(
        characterId: string, 
        type: 'Card' | 'Script' | 'Video', 
        rarityFilter: string
    ): Promise<CollectionResponse> {
        
        // ================= [START] 字段映射监控区域 =================
        try {
            // 1. 准备业务数据
            // 根据 FieldMapper.P_10 定义：
            // pageContext (FID_P10_001) 是一个包含 characterId 和 collectionType 的对象
            // activeRarityFilter (FID_P10_003) 对应 rarityFilter
            const businessData = {
                pageContext: {
                    characterId: characterId,
                    collectionType: type
                },
                activeRarityFilter: rarityFilter
            };

            // 2. 映射为 FID 并打印
            const payload = mapToFid(businessData, FieldMapper.P_10);
            
            console.log(`[API] Fetching P10 Detail. Transmitting Payload (FID Mapped):`, payload);
            // 预期输出: { "FID_P10_001": { characterId: "...", collectionType: "..." }, "FID_P10_003": "..." }
        } catch (e) {
            console.warn('[API] Mapping warning:', e);
        }
        // ================= [END] 字段映射监控区域 ===================

        console.log(`[API] Fetching P10 data: char=${characterId}, type=${type}, rarity=${rarityFilter}`);
        await delay(500);

        // --- Mock Data Generation (保持原样) ---
        // 实际开发中这里是 axios.get(...)
        const mockItems: CollectionItemDTO[] = Array.from({ length: 15 }).map((_, i) => {
            // 随机生成 1-5 的稀有度
            const randomLevel = (i % 5) + 1; 
            let itemRarityStr = 'Normal';
            if (randomLevel === 3) itemRarityStr = 'Rare';
            if (randomLevel === 4) itemRarityStr = 'S_Rare';
            if (randomLevel === 5) itemRarityStr = 'SS_Rare';

            return {
                id: `item_${type}_${i + 1}`,
                name: `${type} Item ${i + 1}`,
                level: randomLevel,
                // 根据类型返回不同的模拟图片
                imageUrl: `/static/images/P_10/${type.toLowerCase()}_${i % 3}.png`,
                _rarityStr: itemRarityStr // 内部辅助字段，用于模拟筛选
            };
        });

        // 模拟筛选逻辑 (后端行为)
        let filteredItems = mockItems;
        if (rarityFilter !== 'All') {
            filteredItems = mockItems.filter(item => item._rarityStr === rarityFilter);
        }

        return {
            characterName: `Character ${characterId}`,
            items: filteredItems
        };
    }
};