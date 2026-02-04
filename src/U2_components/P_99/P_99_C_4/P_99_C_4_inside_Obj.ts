export interface IProps {
  // [FID_P99_C4_001]
  isSelected: boolean;
  disabled?: boolean;
  tag?: string;
  size?: 'large' | 'default' | 'small';
  type?: 'primary' | 'success' | 'warning' | 'danger';
  plain?: boolean;
  round?: boolean;
  circle?: boolean;
  loading?: boolean;
}
export interface IEmits {
  (e: 'click'): void;
  (e: 'select'): void;
}