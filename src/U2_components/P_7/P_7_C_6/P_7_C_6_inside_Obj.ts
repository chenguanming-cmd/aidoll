export interface StoryItem {
  id: string;
  imageUrl: string;
  title: string;
  [key: string]: any;
}

export interface IProps {
  /**
   * [FID_P7_C6_001] 顶部轮播数据
   */
  topItems?: StoryItem[];

  /**
   * [FID_P7_C6_002] 网格列表数据
   */
  gridItems?: StoryItem[];

  loading?: boolean;
  showEmptyState?: boolean;
  emptyStateMessage?: string;
  direction?: 'horizontal' | 'vertical';
}

export type CardClickPayload = {
  cardType: 'top' | 'grid';
  data: StoryItem;
};