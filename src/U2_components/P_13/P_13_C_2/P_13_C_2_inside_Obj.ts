// FID_P13_C2_001
export interface IMessageData {
  id: string;
  type: 'activity' | 'system';
  title: string;
  date: string;
  isRead: boolean;
}

export interface IProps {
  messageData: IMessageData;
}

export type IEmits = (e: 'select', messageId: string) => void;