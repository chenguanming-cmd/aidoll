import { CSSProperties } from 'vue';

export interface ICardData {
  title: string;
  imageUrl: string;
  [key: string]: any; 
}

export interface IProps {
  /**
   * [FID_P7_C16_001] 卡片核心数据
   */
  cardData: ICardData;

  // [FID_P7_C16_002]
  width?: string;
  
  // [FID_P7_C16_003]
  height?: string;

  shake?: boolean;

  header?: string;
  footer?: string;
  bodyStyle?: CSSProperties;
  shadow?: 'always' | 'hover' | 'never';
  headerClass?: string;
  bodyClass?: string;
  footerClass?: string;
}

export type IEmits = {
  (e: 'click', data: ICardData): void;
};
