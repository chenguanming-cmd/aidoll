// ============================================================================
// File: src/U3_api/P_14/A_MessageDetails.ts
// Description: [Req: B-277] P_14 消息详情页数据接口
// Logic: 隔离 Store 与 Mock 数据源。
// ============================================================================

import { IMessageDetails } from '../../U2_components/P_14/P_14_C_1/P_14_C_1_inside_Obj';

// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

// 模拟 API 请求
export const A_MessageDetails = {
  /**
   * 获取消息详情
   * 对应 FID_P14_001 数据源
   */
  async getMessageDetails(id: string): Promise<IMessageDetails> {
    
    // ================= [START] 字段映射监控区域 =================
    try {
        // 1. 准备业务数据
        // 根据 FieldMapper.P_14 定义，核心数据对象是 messageDetails (FID_P14_001)
        // 模拟请求该对象详情，将 ID 封装在对象内部传输
        const businessData = {
            messageDetails: { id: id }
        };

        // 2. 映射为 FID 并打印
        // 映射规则 P_14: messageDetails -> FID_P14_001
        const payload = mapToFid(businessData, FieldMapper.P_14);
        
        console.log(`[API] Fetching Message Details. Transmitting Payload (FID Mapped):`, payload);
        // 预期输出: { "FID_P14_001": { id: "..." } }
    } catch (e) {
        console.warn('[API] Mapping warning:', e);
    }
    // ================= [END] 字段映射监控区域 ===================

    // 模拟网络延迟
    await new Promise(resolve => setTimeout(resolve, 1000));

    // 构造 Mock 数据
    // 逻辑：如果 ID 包含 'activity'，则视为活动消息，显示跳转按钮
    const isActivity = id.includes('activity');
    
    if (isActivity) {
      return {
        id: id,
        title: 'Limited Time Summer Festival!',
        date: '2025-08-12 10:30:00',
        type: 'activity',
        content: '<p>The summer festival is now live!</p><p>Join now to unlock exclusive rewards.</p>',
        // 【修改点】将 P_Event_Summer 改为 P_13 (消息列表页)，确保路由能找到目标
        navigationLink: 'P_13', 
      };
    } else {
      return {
        id: id,
        title: 'Server Maintenance Notice',
        date: '2025-08-11 18:00:00',
        type: 'system',
        content: '<p>Servers will be down for maintenance.</p>',
        navigationLink: '', // 无链接，不显示按钮
      };
    }
  }
};
