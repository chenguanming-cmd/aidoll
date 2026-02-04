// ============================================================================
// File: src/U3_api/P_12/A_UserProfile.ts
// Description: [Req: B-258, B-262] P_12 用户个人信息页数据接口
// Logic: 隔离 Store 与 Mock 数据源。
// ============================================================================

// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

// 模拟 API 网络延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export interface UserInfoDTO {
  id: string;
  username: string;
  avatarUrl: string;
  // 其他可能的用户属性
}

export interface AvatarItemDTO {
  id: string;
  src: string;
  type: 'system' | 'reward' | 'store';
  isLocked?: boolean;
  unlockCondition?: string;
  isPurchased?: boolean;
  priceData?: {
    currency: string;
    amount: number;
  };
}

export interface AvatarDataResponse {
  system: AvatarItemDTO[];
  rewards: AvatarItemDTO[];
  store: AvatarItemDTO[];
}

export const UserProfileApi = {
    /**
     * [API] 获取当前用户信息
     * 对应 FID_P12_001 (username/avatarUrl)
     * 备注: GET 请求无入参，无需映射请求 Payload
     */
    async fetchUserProfile(): Promise<UserInfoDTO> {
        console.log('[API] Fetching User Profile (No params to map)...');
        await delay(300);
        const p12Images = import.meta.glob('../../static/images/P_12/*', {
            eager: true,
            query: '?url',
            import: 'default',
        });
        const r = (name: string): string =>
            (p12Images[`../../static/images/P_12/${name}`] as string) ||
            `/static/images/P_12/${name}`;

        return {
            id: 'u_12345',
            username: 'PlayerOne',
            avatarUrl: r('P_12_E_8 (3).png')
        };
    },

    /**
     * [API] 获取所有可用头像列表
     * 对应 FID_P12_002
     */
    async fetchAllAvatars(): Promise<AvatarDataResponse> {
        console.log('[API] Fetching All Avatars (No params to map)...');
        await delay(500);
        const p12Images = import.meta.glob('../../static/images/P_12/*', {
            eager: true,
            query: '?url',
            import: 'default',
        });
        const r = (name: string): string =>
            (p12Images[`../../static/images/P_12/${name}`] as string) ||
            `/static/images/P_12/${name}`;

        return {
            system: Array.from({ length: 5 }, (_, i) => ({ 
                id: `sys_${i}`, 
                src: r('P_12_E_8 (3).png'), 
                type: 'system' 
            })),
            rewards: Array.from({ length: 10 }, (_, i) => ({
                id: `rew_${i}`,
                src: r('P_12_E_9.png'),
                type: 'reward',
                isLocked: i > 4,
                unlockCondition: 'Complete Chapter 10 to unlock'
            })),
            store: Array.from({ length: 10 }, (_, i) => ({
                id: `sto_${i}`,
                src: r('P_12_E_8 (1).png'),
                type: 'store',
                isPurchased: i < 2,
                priceData: { currency: 'diamond', amount: 100 + i * 10 }
            })),
        };
    },

    /**
     * [API] 更新用户头像
     * 对应 B-266
     * 修改: 应用字段映射
     */
    async updateAvatar(avatarUrl: string): Promise<{ success: boolean }> {
        // ================= [START] 字段映射监控区域 =================
        try {
            // 1. 准备业务数据
            // 根据 FieldMapper.P_12_C_1 定义，头像图片对应 src
            const businessData = {
                src: avatarUrl
            };

            // 2. 映射为 FID 并打印
            // 映射规则 P_12_C_1: src -> FID_P12_C1_001
            const payload = mapToFid(businessData, FieldMapper.P_12_C_1);
            
            console.log(`[API] Updating Avatar. Transmitting Payload (FID Mapped):`, payload);
            // 预期输出: { "FID_P12_C1_001": "/path/to/avatar.png" }
        } catch (e) {
            console.warn('[API] Mapping warning:', e);
        }
        // ================= [END] 字段映射监控区域 ===================

        await delay(300);
        console.log(`[API] Avatar updated to ${avatarUrl}`);
        return { success: true };
    },

    /**
     * [API] 购买头像
     * 对应 B-268
     * 修改: 应用字段映射
     */
    async purchaseAvatar(avatarId: string): Promise<{ success: boolean }> {
        // ================= [START] 字段映射监控区域 =================
        try {
            // 1. 准备业务数据
            // 商店头像对应 P_12_C_11, 其数据 prop 为 itemData
            const businessData = {
                itemData: { id: avatarId }
            };

            // 2. 映射为 FID 并打印
            // 映射规则 P_12_C_11: itemData -> FID_P12_C11_001
            const payload = mapToFid(businessData, FieldMapper.P_12_C_11);
            
            console.log(`[API] Purchasing Avatar. Transmitting Payload (FID Mapped):`, payload);
            // 预期输出: { "FID_P12_C11_001": { id: "..." } }
        } catch (e) {
            console.warn('[API] Mapping warning:', e);
        }
        // ================= [END] 字段映射监控区域 ===================

        await delay(300);
        console.log(`[API] Avatar purchased: ${avatarId}`);
        return { success: true };
    }
};
