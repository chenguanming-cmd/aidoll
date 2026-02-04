// ============================================================================
// File: src/U3_api/P_16/A_Packages.ts
// Description: [Req: B-290] P_16 钻石套餐列表数据接口
// Logic: 隔离 Store 与 Mock 数据源。
// ============================================================================

// [新增] 引入字段映射工具
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

// 定义数据接口
export interface IPackageAPI {
  id: string;
  name: string;
  price: number;
  diamondAmount: number;
  gifUrl: string;
  description: string;
}

/**
 * 获取钻石套餐列表
 * 对应业务需求: B-290
 * 对应 FID: FID_P16_001 (packages)
 */
export async function API_GetProductPackages(): Promise<IPackageAPI[]> {
  
  // [日志] 记录调用
  console.log('[API] Fetching product packages (No params to map)...');
  
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 800));

  // Mock 数据
 
   return [
 
     { id: 'pkg_1', name: 'Starter Pack', price: 9.99, diamondAmount: 100, gifUrl: '/static/images/P_16/P_16_E_6.gif', description: '100 diamonds.' },
 
     { id: 'pkg_2', name: 'Value Pack', price: 29.99, diamondAmount: 500, gifUrl: '/static/images/P_16/P_16_E_6.gif', description: '500 diamonds.' },
 
     { id: 'pkg_3', name: 'Pro Pack', price: 99.99, diamondAmount: 2000, gifUrl: '/static/images/P_16/P_16_E_6.gif', description: '2000 diamonds.' },
 
     { id: 'pkg_4', name: 'Mega Pack', price: 149.99, diamondAmount: 3500, gifUrl:'/static/images/P_16/P_16_E_6.gif', description: '3500 diamonds.' },
 
     { id: 'pkg_5', name: 'Giant Pack', price: 199.99, diamondAmount: 5000, gifUrl: '/static/images/P_16/P_16_E_6.gif', description: '5000 diamonds.' },
 
     { id: 'pkg_6', name: 'Ultimate Pack', price: 299.99, diamondAmount: 10000, gifUrl: '/static/images/P_16/P_16_E_6.gif', description: '10000 diamonds.' },
 
   ];
}