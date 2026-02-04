// ============================================================================
// File: src/U3_api/P_8/A_CharacterList.ts
// Description: [Req: B-214] P_8 角色列表数据接口
// Logic: 隔离 Store 与 Mock 数据源，符合 Component -> Store -> API 架构。
// ============================================================================

// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

// 模拟 API 网络延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export interface CharacterDTO {
  id: string;
  name: string;
  avatarUrl: string;
  imageUrl: string;
  isUnlocked: boolean;
  bio: string;
  favorabilityLevel: number;
  gifts: any[];
  favorability: {
    currentPoints: number;
    pointsForNextLevel: number;
  };
}

// Mock 数据源 (原 P_8.vue 中的数据 - 严格保持不变)
const MOCK_CHARACTERS: CharacterDTO[] = [
    { 
        id: 'char1', 
        name: 'Evelyn', 
        avatarUrl: '/static/images/P_8/char1.png', 
        isUnlocked: true, 
        imageUrl: '/static/images/P_8/char1_full.png', 
        bio: '优雅而果断的模特，梦想成为顶级模特。', 
        favorabilityLevel: 5, 
        gifts: [], 
        favorability: { currentPoints: 35, pointsForNextLevel: 200 } 
    },
    { 
        id: 'char2', 
        name: 'Kael', 
        avatarUrl: '/static/images/P_8/char2.png', 
        isUnlocked: true, 
        imageUrl: '/static/images/P_8/char2_full.png', 
        bio: '沉默的剑士，背负着家族的秘密。', 
        favorabilityLevel: 3, 
        gifts: [], 
        favorability: { currentPoints: 80, pointsForNextLevel: 150 } 
    },
    { 
        id: 'char3', 
        name: 'Mira', 
        avatarUrl: '/static/images/P_8/char3.png', 
        isUnlocked: true, 
        imageUrl: '/static/images/P_8/char3_full.png', 
        bio: '调皮的冒险者，喜欢探索未知世界。', 
        favorabilityLevel: 4, 
        gifts: [], 
        favorability: { currentPoints: 120, pointsForNextLevel: 180 } 
    },
    { 
        id: 'char4', 
        name: '???', 
        avatarUrl: '/static/images/P_8/avatar.png', 
        isUnlocked: false, 
        imageUrl: '', 
        bio: '', 
        favorabilityLevel: 0, 
        gifts: [], 
        favorability: { currentPoints: 0, pointsForNextLevel: 100 } 
    },
    { 
        id: 'char5', 
        name: '???', 
        avatarUrl: '/static/images/P_8/avatar_2.png', 
        isUnlocked: false, 
        imageUrl: '', 
        bio: '', 
        favorabilityLevel: 0, 
        gifts: [], 
        favorability: { currentPoints: 0, pointsForNextLevel: 100 } 
    }
];

export const CharacterListApi = {
    /**
     * [API] 获取角色列表
     * 对应 FID: FID_P8_001 (allCharacters - 响应数据)
     * 备注: GET 请求无入参，无需映射请求 Payload
     */
    async fetchCharacters(): Promise<CharacterDTO[]> {
        // [日志] 记录调用行为，保持与其他 API 一致的监控风格
        console.log('[API] Fetching Character List (No params to map)...');
        
        await delay(500);
        return MOCK_CHARACTERS;
    }
};