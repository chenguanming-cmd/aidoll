// ============================================================================
// File: src/U3_api/P_15/A_Consumption.ts
// Description: [Req: B-284] P_15 消费记录数据接口
// Logic: 隔离 Store 与 Mock 数据源。
// ============================================================================

// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

// 定义数据接口，供 Store 和组件使用
export interface IConsumptionRecord {
  orderId: string;
  quantity: number | string;
  assetUnit: string;
  date: string;
}

/**
 * 获取消费记录列表
 * 对应 C3: B-284 业务需求
 * 对应 FID: FID_P15_001 (records)
 */
export async function API_GetConsumptionRecords(): Promise<IConsumptionRecord[]> {
  
  // [日志] 记录调用，保持与其他 API 一致的监控风格
  // 目前无入参，若有筛选参数可在此处映射
  console.log('[API] Fetching Consumption Records (No params to map)...');

  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1500));

  // 模拟随机错误 (保留原 P_15.vue 逻辑)
  if (Math.random() > 0.9) {
    throw new Error('Failed to fetch consumption records.');
  }

  // 模拟数据生成 (保留原 P_15.vue 逻辑)
  return Array.from({ length: 15 }, (_, i) => ({
    orderId: `TXN${(Date.now() - i * 100000).toString().slice(-5)}`,
    quantity: (i % 3 === 0) ? `+${(i + 1) * 10}` : `-${(i + 1) * 5}`,
    assetUnit: (i % 3 === 0) ? '钻石' : '能量值',
    date: new Date(Date.now() - i * 86400000).toISOString().split('T')[0],
  }));
}