// ============================================================================
// File: src/U3_api/P_17/A_Membership.ts
// Description: [Req: B-301, B-314] P_17 会员订阅页数据接口
// Logic: 隔离 Store 与 Mock 数据源。
// ============================================================================

// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

export interface IMembershipDataAPI {
  id: string;
  price: string;
  duration: string;
  name: string;
  description: string;
}

/**
 * 获取会员套餐列表
 * 对应业务需求: B-301, B-308
 * 对应 FID: FID_P17_001 (gold), FID_P17_002 (silver)
 */
export async function API_GetMembershipPackages(): Promise<{ gold: IMembershipDataAPI, silver: IMembershipDataAPI }> {
  
  // [日志] 记录调用 (无参 GET)
  console.log('[API] Fetching membership packages (No params to map)...');
  
  await new Promise(resolve => setTimeout(resolve, 800));

  // Mock Data (保持原样)
  return {
    gold: {
      id: 'gold_member_01',
      price: '¥19.9',
      duration: '/ month',
      name: 'Gold Vip',
      description: 'Unlock Gold VIP Benefits',
    },
    silver: {
      id: 'silver_member_01',
      price: '¥9.9',
      duration: '/ month',
      name: 'VIP',
      description: 'Unlock VIP Benefits',
    }
  };
}

/**
 * 处理会员支付
 * 对应业务需求: B-314
 * 对应 FID: FID_P17_003 (selectedMembership - 作为支付的核心标识)
 */
export async function API_ProcessMembershipPayment(membershipId: string, price: string): Promise<{ success: boolean; transactionId: string }> {
  
  // ================= [START] 字段映射监控区域 =================
  try {
      // 1. 准备业务数据
      // 页面中选中的会员 ID 对应 State 中的 selectedMembership (FID_P17_003)
      const businessData = {
          selectedMembership: membershipId
          // price 是辅助信息，若需映射可根据具体组件绑定，这里主要映射核心 ID
      };

      // 2. 映射为 FID 并打印
      // 映射规则 P_17: selectedMembership -> FID_P17_003
      const payload = mapToFid(businessData, FieldMapper.P_17);
      
      console.log(`[API] Processing Membership Payment. Transmitting Payload (FID Mapped):`, payload);
      // 预期输出: { "FID_P17_003": "gold_member_01" }
  } catch (e) {
      console.warn('[API] Mapping warning:', e);
  }
  // ================= [END] 字段映射监控区域 ===================

  console.log(`[API] Processing payment for Membership: ${membershipId} (${price})`);
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Mock Success (保持原样)
  return {
    success: true,
    transactionId: `MEM_TRANS_${Date.now()}`
  };
}