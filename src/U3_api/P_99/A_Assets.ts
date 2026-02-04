// ============================================================================
// File: src/U3_api/P_99/A_Assets.ts
// Description: [Req: B-166, B-167] 负责全局资产数据的获取
// Logic: 隔离 Store 与 Mock 数据源。
// ============================================================================

// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

export interface IUserAssets {
  diamondCount: number;
  energyCount: number;
}

/**
 * 获取用户当前资产
 * 对应业务需求: B-166, B-167
 * 对应 FID: FID_P99_C30_001 (diamondCount), FID_P99_C30_002 (energyCount) - 响应数据
 */
export async function API_GetUserAssets(): Promise<IUserAssets> {
  
  // [日志] 记录调用 (GET 请求无入参需映射)
  console.log('[API] Fetching user assets (No params to map)...');
  
  // 模拟网络延迟和返回数据
  await new Promise(resolve => setTimeout(resolve, 300));
  return {
    diamondCount: 1250,
    energyCount: 80
  };
}