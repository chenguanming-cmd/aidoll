export interface IProps {
  /**
   * [FID_P5_C2_001] 大幕标题
   */
  title: string;
  
  type?: 'primary' | 'success' | 'warning' | 'danger';
  size?: 'large' | 'default' | 'small';
  truncated?: boolean;
  lineClamp?: string | number;
  tag?: string;
}