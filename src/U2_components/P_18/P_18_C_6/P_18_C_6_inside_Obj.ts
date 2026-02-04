export interface IProps {
  // [FID_P18_C6_001] 错误消息内容
  message?: string;

  // Library Props
  title?: string;
  type?: 'primary' | 'success' | 'warning' | 'info' | 'error';
}