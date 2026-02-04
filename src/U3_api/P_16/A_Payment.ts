// ============================================================================
// File: src/U3_api/P_16/A_Payment.ts
// Description: [Req: B-299] P_16 支付处理接口
// Logic: 隔离 Store 与 Mock 数据源。
// ============================================================================

// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

/**
 * 发起支付请求
 * 对应业务需求: B-299
 * 对应 FID: FID_P16_C10_001 (packageId)
 */
export async function API_ProcessPayment(packageId: string, userId: string): Promise<{ success: boolean; transactionId: string }> {
  
  // ================= [START] 字段映射监控区域 =================
  try {
      // 1. 准备业务数据
      // 支付按钮组件 P_16_C_10 接收 packageId 作为 Prop
      // 我们模拟将此 ID 发送给后端
      const businessData = {
          packageId: packageId,
          // userId 虽未在 CSV P_16 中定义，但作为支付必要参数，
          // 若 FieldMapper 中无 Global 定义，mapToFid 会保留原键名，不影响功能
          userId: userId 
      };

      // 2. 映射为 FID 并打印
      // 映射规则 P_16_C_10: packageId -> FID_P16_C10_001
      const payload = mapToFid(businessData, FieldMapper.P_16_C_10);
      
      console.log(`[API] Processing Payment. Transmitting Payload (FID Mapped):`, payload);
      // 预期输出: { "FID_P16_C10_001": "pkg_1", "userId": "..." }
  } catch (e) {
      console.warn('[API] Mapping warning:', e);
  }
  // ================= [END] 字段映射监控区域 ===================

  console.log(`[API] Processing payment for Package: ${packageId}, User: ${userId}`);
  
  // 模拟支付处理延迟
  await new Promise(resolve => setTimeout(resolve, 1500));

  // 模拟支付成功 (保持原样)
  return { 
      success: true, 
      transactionId: `TRANS_${Date.now()}` 
  };
}
