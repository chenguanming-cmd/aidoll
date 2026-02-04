export interface IProps {
  // [FID_P99_C6_001]
  isSelected: boolean;
  disabled?: boolean;
  type?: 'primary' | 'success' | 'warning' | 'danger';
  size?: 'large' | 'default' | 'small';
  loading?: boolean;
}
export interface IEmits {
  (e: 'click'): void;
  (e: 'select'): void;
}