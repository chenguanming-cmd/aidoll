// ============================================================================
// File: src/U3_api/P_4/A_Selection.ts
// Description: [Req: B-103 ~ B-112] 负责 P_4 页面选角相关数据的获取与提交。
// Logic: 隔离 Store 与 Mock 数据源 (JSON)，符合 Component -> Store -> API 架构。
// ============================================================================

import pageConfig from '@/U8_config/plot_choice_config.json';
// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

// 模拟 API 网络延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const SelectionApi = {
    /**
     * [API] 获取选角页面配置数据 (剧本标题、角色集合)
     * 对应 FID: FID_P4_001 (scriptTitle), FID_P4_002 (characterSets)
     * 备注: GET 请求通常无 Request Body，此处不演示入参映射，但返回数据字段通常在 Store 层处理。
     */
    async fetchSelectionConfig() {
        console.log('[API] Fetching selection config...');
        await delay(50); // 模拟网络耗时
        
        // 模拟后端返回的数据结构
        return {
            scriptTitle: pageConfig.scriptTitle,
            characterSets: pageConfig.characterSets
        };
    },

    /**
     * [API] 提交用户的选择 (模拟)
     * 对应 FID: FID_P4_C12_002 (selectionData)
     * 修改: 应用字段映射
     */
    async submitSelection(payload: { scriptTitle: string; selectedAct: any }) {
        // 1. 准备业务数据
        // 根据 FieldMapper.P_4_C_12，提交的数据整体被称为 'selectionData' (FID_P4_C12_002)
        const businessData = {
            selectionData: payload
        };

        // 2. 映射为 FID
        // 映射规则 P_4_C_12: selectionData -> FID_P4_C12_002
        const transportPayload = mapToFid(businessData, FieldMapper.P_4_C_12);

        console.log('[API] User Selection Submitted. Transmitting Payload:', transportPayload);
        // 预期输出: { "FID_P4_C12_002": { scriptTitle: "...", selectedAct: {...} } }

        await delay(30);
        
        return { success: true };
    }
};