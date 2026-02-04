// ============================================================================
// File: src/U3_api/P_19/A_Share.ts
// Description: [Req: B-328, B-332~B-334] P_19 分享页接口
// Logic: 隔离 Store 与 Mock 数据源。
// ============================================================================

// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

export interface IShareDataAPI {
  imageUrl: string;
  qrCodeUrl: string;
  shareUrl: string;
  rewardText: string;
}

/**
 * 模拟获取分享数据（实际场景可能从后端获取）
 * 对应 FID: FID_P19_C1_001 (shareData)
 */
export async function API_GetShareData(initialData?: IShareDataAPI): Promise<IShareDataAPI> {
  // [字段编码化] 自动添加的映射逻辑
  // 注意：只在有数据时才进行映射
  if (initialData) {
    const mappedPayload = mapToFid(initialData, FieldMapper.P_19);
    console.log('[P_19] Transmitting Payload (FID Mapped):', mappedPayload);
  }

  // [日志] 记录调用 (Get请求无核心入参需映射)
  console.log('[API] Fetching Share Data (No params to map)...');

  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 500));

  return initialData || {
    imageUrl: '',
    qrCodeUrl: '',
    shareUrl: '',
    rewardText: ''
  };
}

/**
 * 模拟各平台分享操作
 * 对应业务需求: B-332 ~ B-334
 * 修改: 应用字段映射监控
 */
export async function API_ShareToPlatform(platform: string, url: string): Promise<boolean> {

  // ================= [START] 字段映射监控区域 =================
  try {
    // 1. 动态选择映射规则
    // 不同平台的分享按钮对应不同的组件 ID
    let mappingRule = FieldMapper.P_19_C_5; // 默认为通用容器

    if (platform === 'Facebook') mappingRule = FieldMapper.P_19_C_9;   // FID_P19_C9_001
    else if (platform === 'Twitter') mappingRule = FieldMapper.P_19_C_10; // FID_P19_C10_001
    else if (platform === 'WhatsApp') mappingRule = FieldMapper.P_19_C_11; // FID_P19_C11_001

    // 2. 准备业务数据
    // 根据定义，这些组件的核心数据 Prop 都是 'shareUrl'
    const businessData = {
      shareUrl: url
    };

    // 3. 映射为 FID 并打印
    const payload = mapToFid(businessData, mappingRule);

    console.log(`[API] Sharing to ${platform}. Transmitting Payload (FID Mapped):`, payload);
    // 预期输出: { "FID_P19_C9_001": "https://..." }
  } catch (e) {
    console.warn('[API] Mapping warning:', e);
  }
  // ================= [END] 字段映射监控区域 ===================

  console.log(`[API] Sharing to ${platform}: ${url}`);
  // 模拟API调用
  return true;
}