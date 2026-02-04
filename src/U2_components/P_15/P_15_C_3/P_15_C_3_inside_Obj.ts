export interface IProps {
  // [FID_P15_C3_001]
  amount: number;
  type?: 'primary' | 'success' | 'warning' | 'danger';
  size?: 'large' | 'default' | 'small';
  truncated?: boolean;
  lineClamp?: string | number;
  tag?: string;
}