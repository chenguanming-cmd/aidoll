export interface IProps {
  // [FID_P17_C14_001]
  disabled?: boolean;
  size?: 'large' | 'default' | 'small';
  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  plain?: boolean;
  round?: boolean;
  circle?: boolean;
  loading?: boolean;
  icon?: any;
  color?: string;
  tag?: any;
}