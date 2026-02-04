// ============================================================================
// File: src/U3_api/P_99/A_Common.ts
// Description: [Req: B-164, B-150] 负责搜索、反馈等通用操作
// Logic: 隔离 Store 与 Mock 数据源。
// ============================================================================

// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

/**
 * 执行全站搜索
 * 对应业务需求: B-164
 * 对应 FID: FID_P99_C28_001 (modelValue - 搜索关键词)
 * 修改: 应用字段映射监控
 */
export async function API_GlobalSearch(keyword: string): Promise<any[]> {

  // ================= [START] 字段映射监控区域 =================
  try {
    // 1. 准备业务数据
    // 搜索组件 P_99_C_28 的输入值对应 modelValue
    const businessData = {
      modelValue: keyword
    };

    // 2. 映射为 FID 并打印
    // 映射规则 P_99_C_28: modelValue -> FID_P99_C28_001
    const payload = mapToFid(businessData, FieldMapper.P_99_C_28);

    console.log(`[API] Searching. Transmitting Payload (FID Mapped):`, payload);
    // 预期输出: { "FID_P99_C28_001": "search_term" }
  } catch (e) {
    console.warn('[API] Mapping warning:', e);
  }
  // ================= [END] 字段映射监控区域 ===================

  console.log(`[API] Searching for: ${keyword}`);
  await new Promise(resolve => setTimeout(resolve, 500));
  return [
    { id: 1, title: 'Result 1' },
    { id: 2, title: 'Result 2' }
  ];
}

/**
 * 提交用户反馈
 * 对应业务需求: B-150
 * 备注: 简单反馈操作，若无具体 FID 定义则仅做日志记录
 */
export async function API_SubmitFeedback(content: string): Promise<boolean> {
  // [字段编码化] 修正映射逻辑
  // mapToFid 期望接收对象，而不是单个字符串值
  const businessData = { content };
  const mappedPayload = mapToFid(businessData, FieldMapper.P_99);
  console.log('[P_99] Transmitting Payload (FID Mapped):', mappedPayload);

  console.log(`[API] Submitting feedback: ${content}`);
  return true;
}