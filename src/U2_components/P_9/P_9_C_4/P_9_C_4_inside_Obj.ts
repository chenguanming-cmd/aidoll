import { CollectionItemDTO } from '@/U3_api/P_9/A_Collection';

export interface IItemClickPayload {
  characterId: string;
  filterType: string;
}

export interface IProps {
  /**
   * [FID_P9_C4_001] 收藏品数据列表
   */
  items: CollectionItemDTO[];

  /**
   * [FID_P9_C4_002] 加载状态
   */
  loading?: boolean;

  /**
   * [FID_P9_C4_003] 当前筛选类型
   */
  filterType: 'Card' | 'Script' | 'Video';

  direction?: 'horizontal' | 'vertical';
  height?: string;
  width?: string;
}