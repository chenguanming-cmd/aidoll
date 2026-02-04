import { IConsumptionRecord } from '@/U3_api/P_15/A_Consumption';

// [FID_P15_C1_001] Interface Definition
export interface IRecord extends IConsumptionRecord {}

export interface IProps {
  // [FID_P15_C1_001]
  records: IRecord[];
  
  // [FID_P15_C1_002]
  isLoading?: boolean;
  
  height?: string | number;
  maxHeight?: string | number;
  native?: boolean;
  always?: boolean;
  noresize?: boolean;
  tag?: string;
}

export type IEmits = {
  (e: 'requestHelp', payload: { orderId: string }): void;
  (e: 'scroll', payload: { scrollTop: number, scrollLeft: number }): void;
  (e: 'end-reached', direction: 'top' | 'bottom' | 'left' | 'right'): void;
};