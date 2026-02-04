export interface IMessageDetails {
  id: string;
  title: string;
  date: string;
  type: 'activity' | 'system';
  content: string;
  navigationLink: string;
}

export interface IProps {
  // FID_P14_C1_001
  // 保持允许 null，但在 P_14.vue 加载完成前可能会传入 null
  messageDetails: IMessageDetails | null;
  // FID_P14_C1_002
  isLoading?: boolean;
}