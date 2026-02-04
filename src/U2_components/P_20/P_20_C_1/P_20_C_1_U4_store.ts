// U2_components/P_20/P_20_C_1/P_20_C_1_U4_store.ts
// 该文件作为组件与Store层的接口，只定义和传递对象

import { useS107Store } from '../../../U4_stores/S_107';

/**
 * 获取对S107聚合Store的访问接口
 * @returns S107 Store 实例
 */
export function useMontageStore() {
  return useS107Store();
}