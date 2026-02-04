// ============================================================================
// File: src/U3_api/P_11/A_Showcase.ts
// Description: [Req: B-248, B-247] P_11 收藏展示页数据接口
// Logic: 隔离 Store 与 Mock 数据源。
// ============================================================================

// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

// 模拟 API 网络延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export interface CollectibleData {
  type: 'static' | 'animated';
  assetUrl: string;
  stickerUrl: string;
  logoUrl: string;
  rarity: number;
  description: string;
  characterName: string;
}

export interface InteractionItem {
  id: string;
  iconUrl: string;
  name: string;
}

export const ShowcaseApi = {
    /**
     * [API] 获取收藏品详情
     * 对应 FID_P11_001 (collectible 数据源)
     * 修改: 增加映射监控
     */
    async fetchCollectible(itemId: string): Promise<CollectibleData> {
        
        // ================= [START] 字段映射监控区域 =================
        try {
            // 1. 准备业务数据
            // 根据 FieldMapper.P_11 定义，核心数据对象是 'collectible'
            // 这里模拟查询该对象的动作
            const businessData = {
                collectible: { itemId: itemId } 
            };

            // 2. 映射为 FID 并打印
            // 映射规则 P_11: collectible -> FID_P11_001
            const payload = mapToFid(businessData, FieldMapper.P_11);
            
            console.log(`[API] Fetching Collectible. Transmitting Payload (FID Mapped):`, payload);
            // 预期输出: { "FID_P11_001": { itemId: "..." } }
        } catch (e) {
            console.warn('[API] Mapping warning:', e);
        }
        // ================= [END] 字段映射监控区域 ===================

        await delay(500);
        return {
            type: 'static',
            assetUrl: `/static/images/P_11/collectible_${itemId}.png`,
            stickerUrl: `/static/images/P_11/sticker_${itemId}.png`,
            logoUrl: `/static/images/P_11/logo.png`,
            rarity: 5,
            description: 'This is a sample description for the collectible.',
            characterName: 'Sample Character'
        };
    },

    /**
     * [API] 获取侧栏互动选项列表
     * 对应 FID_P11_002 (interactionItems)
     */
    async fetchInteractionItems(): Promise<InteractionItem[]> {
        // [日志] 记录调用，关联 FID_P11_002
        console.log('[API] Fetching Interaction Items (FID_P11_002)...');
        
        await delay(500);
        return [
            { id: 'interact_1', name: 'Touch', iconUrl: '/static/images/P_11/icon_touch.png' },
            { id: 'interact_2', name: 'Gift', iconUrl: '/static/images/P_11/icon_gift.png' },
            { id: 'interact_3', name: 'Share', iconUrl: '/static/images/P_11/icon_share.png' }
        ];
    }
};
