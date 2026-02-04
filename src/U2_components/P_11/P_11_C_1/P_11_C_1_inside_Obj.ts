import { InteractionItem } from '@/U3_api/P_11/A_Showcase';

export interface IProps {
  /**
   * [FID_P11_C1_001]
   */
  items: InteractionItem[];
  
  height?: string | number;
  maxHeight?: string | number;
  native?: boolean;
  always?: boolean;
  noresize?: boolean;
  tag?: string;
}

export type IEmits = {
  (e: 'scroll', payload: { scrollTop: number; scrollLeft: number }): void;
  (e: 'select', payload: { itemId: string }): void;
};
