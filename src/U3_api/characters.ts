// 文件路径: src/U3_api/P_1/characters.ts

import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

export type CharacterListItem = {
  id: string;
  name: string;
  imageUrl: string;
  level: number;
};

/**
 * [API] 获取角色列表
 * 对应需求: B-022 (P_1_C_25 轮播图数据源)
 */
export async function callGetCharacterList(): Promise<CharacterListItem[]> {
  // 1. 准备请求参数 (当前无参数，若有筛选条件需在此处定义)
  const businessQueryParams = {};

  // 2. 映射为 FID (即使为空也保持架构一致性)
  // 假设 P_1_C_25 组件负责展示，虽无直接请求参数映射，但保留此步骤
  // const payload = mapToFid(businessQueryParams, FieldMapper.P_1_C_25);
  
  console.log('API: Fetching character list...');
  
  return new Promise<CharacterListItem[]>((resolve) => {
    setTimeout(() => {
      // 模拟返回的数据结构，对应 FID_P1_C25_001 (carouselItems)
      resolve([
        { 
          id: 'char_1', 
          name: 'Character 1', 
          imageUrl: '/static/images/P_1/P_1_E_24.png', 
          level: 5 
        },
        { 
          id: 'char_2', 
          name: 'Character 2', 
          imageUrl: '/static/images/P_1/P_1_E_24_1.png', 
          level: 3 
        },
        { 
          id: 'char_3', 
          name: 'Character 3', 
          imageUrl: '/static/images/P_1/P_1_E_24_2.png', 
          level: 10 
        },
        { 
          id: 'noctis_r02', 
          name: 'Noctis R02', 
          imageUrl: '/static/images/P_1/P_1_C_25_Noctis_R02.png', 
          level: 2 
        },
        { 
          id: 'noctis_r03', 
          name: 'Noctis R03', 
          imageUrl: '/static/images/P_1/P_1_C_25_Noctis_R03.png', 
          level: 3 
        },
        { 
          id: 'noctis_r04', 
          name: 'Noctis R04', 
          imageUrl: '/static/images/P_1/P_1_C_25_Noctis_R04.png', 
          level: 4 
        },
        { 
          id: 'noctis_r05', 
          name: 'Noctis R05', 
          imageUrl: '/static/images/P_1/P_1_C_25_Noctis_R05.png', 
          level: 5 
        }
      ]);
    }, 500);
  });
}
