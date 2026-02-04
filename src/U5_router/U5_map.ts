// File: U5_router/U5_map.ts

export const navigationMap: Record<string, string> = {
  // === 原有配置 ===
  'P_0_C_7': 'P_1',
  'P_99_C_3': 'P_7',
  'P_99_C_4': 'P_8',
  'P_99_C_5': 'P_9',
  'P_99_C_6': 'P_16',
  'P_99_C_7': 'P_12',
  'P_99_C_8': 'P_13',
  'P_99_C_9': 'P_15',
  'P_99_C_10': 'P_17',
  'P_99_C_25': 'P_16',
  'P_99_C_31': 'P_16',
  'P_99_C_33': 'P_1',
  'P_99_C_46': 'GO_BACK',
  'P_1_C_8': 'P_12',
  'P_1_C_12': 'P_7',
  'P_1_C_14': 'P_16',
  'P_1_C_17': 'P_9',
  'P_1_C_19': 'P_13',
  'P_1_C_21': 'P_2',
  'P_1_C_23': 'P_6',
  'P_2_C_2': 'P_3',
  'P_3_C_1': 'P_1',
  'P_3_C_2': 'P_7',
  'P_3_C_3': 'P_6',
  'P_4_C_12': 'P_5',
  'P_5_C_3': 'P_3',
  'P_5_C_5': 'P_4',
  'P_5_C_6': 'P_3',
  'P_6_C_25': 'P_9',
  'P_6_C_34': 'P_16',
  'P_7_C_7': 'P_2',
  'P_7_C_16': 'P_2',
  'P_8_C_10': 'P_6',
  'P_8_C_15': 'P_99_C_20',
  'P_9_C_5': 'P_10',
  'P_10_C_10': 'P_11',

  'P_13_C_2': 'P_14',
  'P_14_C_7': 'P_13',
  'P_16_C_11': 'P_17',
  'P_17_C_16': 'P_16',

  // === 基础页面跳转 (Direct Page Navigation) ===
  'P_1': 'P_1',  // 登录成功后跳转到首页
  'P_2': 'P_2',
  'P_3': 'P_3',
  'P_5': 'P_5',
  'P_6': 'P_6',
  'P_13': 'P_13',

  // === [FIX] 新增 P_10 (角色收藏详情页) 的映射 ===
  'P_10': 'P_10',
  'P_11': 'P_11',
  'P_14': 'P_14',

  // === 组件自跳转修复 ===
  'P_7_C_3': 'P_7',
  'P_7_C_4': 'P_7',
  'P_7_C_5': 'P_7',
  'P_ObserverFlow': 'P_ObserverFlow',
};

// 页面分组映射（保持原样）
export const pageGroupMap: Record<string, string> = {
  'P_14': 'P_13',
  'P_17': 'P_16',
};

// 自动生成反向映射（保持原样）
export const pageToComponentMap: Record<string, string> = {};
for (const componentId in navigationMap) {
  const pageId = navigationMap[componentId];
  if (pageId && pageId !== 'GO_BACK' && pageId !== 'EXTERNAL_LINK') {
    if (!pageToComponentMap[pageId]) {
      pageToComponentMap[pageId] = componentId;
    }
  }
}
