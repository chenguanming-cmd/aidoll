// ============================================================================
// File: src/U3_api/P_5/A_Scenario.ts
// Description: [Req: B-118 ~ B-123] P_5 页面数据与逻辑接口
// Logic: 隔离 Mock 数据源，提供剧本信息和跳转目标查找。
// ============================================================================

import pageConfig from '@/U8_config/plot_choice_config.json';

// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

// 模拟 API 网络延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const ScenarioApi = {
    /**
     * [API] 获取当前上下文信息 (剧本标题、选中的大幕)
     * 对应 FID_P5_001, FID_P5_002
     * 备注: GET 请求无入参，无需映射 Payload
     */
    async fetchCurrentScenarioInfo() {
        console.log('[API] Fetching current scenario info...');
        await delay(50);
        
        // 模拟：从 Session 或上一个页面传递的 State 中获取
        // 这里默认取配置文件的第一个 Act 作为演示
        const defaultAct = pageConfig.characterSets[0]; 
        
        return {
            scriptTitle: pageConfig.scriptTitle,
            selectedActTitle: defaultAct ? defaultAct.actTitle : 'Unknown Act',
            selectedActConfig: defaultAct
        };
    },

    /**
     * [API] 根据 Act 标题查找起始 Line ID
     * 业务逻辑：根据用户选中的大幕标题，决定从哪一行台词开始播放
     * 修改: 应用字段映射
     */
    async getStartLineIdByActTitle(title: string): Promise<string | null> {
        // 1. 准备业务数据
        // 根据 FieldMapper.P_5 定义，大幕标题对应的键名是 'selectedActTitle'
        const businessData = {
            selectedActTitle: title
        };

        // 2. 映射为 FID
        // 映射规则 P_5: selectedActTitle -> FID_P5_002
        const payload = mapToFid(businessData, FieldMapper.P_5);

        console.log('[API] Querying Start Line ID. Transmitting Payload:', payload);
        // 预期输出: { "FID_P5_002": "Act 1: The Beginning" }

        await delay(30);

        // 模拟查询逻辑 (本地 Mock)
        const act = pageConfig.characterSets.find(s => s.actTitle === title);
        return act ? act.startLineId : null;
    }
};