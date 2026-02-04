export interface IProps {
  disabled?: boolean;
  // [FID_P99_C3_001]
  isSelected: boolean;
}
export interface IEmits {
  (e: 'click'): void;
  (e: 'select'): void;
}