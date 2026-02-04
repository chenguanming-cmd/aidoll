// ============================================================================
// File: src/U3_api/P_18/A_Support.ts
// Description: [Req: B-320 ~ B-326] P_18 售后工单提交接口
// Logic: 隔离 Store 与 Mock 数据源。
// ============================================================================

// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

export interface ISupportTicketData {
  orderId: string;
  issue: string;
  email: string;
  phone: string;
  remarks: string;
}

/**
 * 提交售后工单
 * 对应业务需求: B-320 ~ B-326
 */
export async function API_SubmitSupportTicket(data: ISupportTicketData): Promise<{ success: boolean; msg?: string }> {
  
  // ================= [START] 字段映射监控区域 =================
  try {
      // 1. 准备映射规则
      // 由于表单字段对应不同的组件，我们需要手动组装映射关系
      const customMapping = {
          orderId: FieldMapper.P_18_C_1.value,   // FID_P18_C1_001
          issue: FieldMapper.P_18_C_2.value,     // FID_P18_C2_001
          email: FieldMapper.P_18_C_3.value,     // FID_P18_C3_001
          phone: FieldMapper.P_18_C_4.value,     // FID_P18_C4_001
          remarks: FieldMapper.P_18_C_5.value    // FID_P18_C5_001
      };

      // 2. 映射为 FID 并打印
      const payload = mapToFid(data, customMapping);
      
      console.log(`[API] Submitting Support Ticket. Transmitting Payload (FID Mapped):`, payload);
      // 预期输出: { "FID_P18_C1_001": "...", "FID_P18_C2_001": "...", ... }
  } catch (e) {
      console.warn('[API] Mapping warning:', e);
  }
  // ================= [END] 字段映射监控区域 ===================

  console.log('[API] Submitting support ticket...', data);
  
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1500));

  // 模拟提交成功
  // 实际项目中此处应调用 axios.post('/api/support/ticket', data)
  return { 
    success: true,
    msg: 'Ticket created successfully'
  };
}