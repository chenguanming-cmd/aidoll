export interface IProps {
  // [FID_P15_C5_001]
  date: string;
  type?: 'primary' | 'success' | 'warning' | 'danger';
  size?: 'large' | 'default' | 'small';
  truncated?: boolean;
  lineClamp?: string | number;
  tag?: string;
}