// ============================================================================
// File: src/U3_api/P_13/A_Message.ts
// Description: [Req: B-271, B-272] P_13 消息列表数据接口
// Logic: 隔离 Store 与 Mock 数据源。
// ============================================================================

import { IMessageData } from '../../U2_components/P_13/P_13_C_2/P_13_C_2_inside_Obj';

// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

// 模拟 API 请求
export const A_Message = {
  /**
   * 获取消息列表 (对应 FID_P13_C1_001 数据源)
   * 备注: GET 请求无入参，无需映射请求 Payload
   */
  async getMessages(): Promise<IMessageData[]> {
    // [日志] 记录调用
    console.log('[API] Fetching Messages (No params to map)...');

    // 模拟网络延迟
    await new Promise(resolve => setTimeout(resolve, 1500));

    // 模拟随机网络错误
    if (Math.random() > 0.8) {
      throw new Error('Network connection failed.');
    }

    // 构造 Mock 数据 (保持原样)
    return Array.from({ length: 20 }, (_, i) => ({
      id: `msg_${i + 1}`,
      type: i % 2 === 0 ? 'activity' : 'system',
      title: i % 2 === 0 ? `Limited Time Event ${i + 1}!` : `System Update Notice #${i + 1}`,
      date: new Date(Date.now() - i * 86400000).toISOString().split('T')[0],
      isRead: i > 2,
    })) as IMessageData[];
  },

  /**
   * 标记消息为已读 (对应 Store S_13_1 逻辑)
   * 对应组件: P_13_C_2 (单个消息卡片)
   * 修改: 应用字段映射
   */
  async markAsRead(messageId: string): Promise<{ success: boolean }> {
    // ================= [START] 字段映射监控区域 =================
    try {
        // 1. 准备业务数据
        // 消息卡片的数据 Prop 是 messageData (FID_P13_C2_001)
        // 我们模拟操作该数据对象
        const businessData = {
            messageData: { id: messageId }
        };

        // 2. 映射为 FID 并打印
        // 映射规则 P_13_C_2: messageData -> FID_P13_C2_001
        const payload = mapToFid(businessData, FieldMapper.P_13_C_2);
        
        console.log(`[API] Marking message read. Transmitting Payload (FID Mapped):`, payload);
        // 预期输出: { "FID_P13_C2_001": { id: "..." } }
    } catch (e) {
        console.warn('[API] Mapping warning:', e);
    }
    // ================= [END] 字段映射监控区域 ===================

    console.log(`[API] Marking message ${messageId} as read`);
    return Promise.resolve({ success: true });
  }
};