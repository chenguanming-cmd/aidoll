export interface IProps {
  // [FID_P15_C2_001]
  orderId: string;
  type?: 'primary' | 'success' | 'warning' | 'danger';
  size?: 'large' | 'default' | 'small';
  truncated?: boolean;
  lineClamp?: string | number;
  tag?: string;
}