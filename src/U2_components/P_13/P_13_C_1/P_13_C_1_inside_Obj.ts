import type { IMessageData } from "../P_13_C_2/P_13_C_2_inside_Obj";

export interface IProps {
  // FID_P13_C1_001
  messages: IMessageData[];
  // FID_P13_C1_002
  isLoading?: boolean;
}

export type IEmits = (e: 'selectMessage', payload: { messageId: string }) => void;