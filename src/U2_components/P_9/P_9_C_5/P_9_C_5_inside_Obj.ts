import { CSSProperties } from 'vue';
import { CollectionItemDTO } from '@/U3_api/P_9/A_Collection';

export interface IProps {
  /**
   * [FID_P9_C5_001] 单个收藏品数据
   */
  itemData: CollectionItemDTO;

  /**
   * [FID_P9_C5_002] 筛选类型
   */
  filterType: 'Card' | 'Script' | 'Video';

  header?: string;
  footer?: string;
  bodyStyle?: CSSProperties;
  shadow?: 'always' | 'never' | 'hover';
  headerClass?: string;
  bodyClass?: string;
  footerClass?: string;
}