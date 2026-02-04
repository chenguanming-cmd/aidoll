export interface IProps {
  // [FID_P99_C11_001]
  visible: boolean;
  // [FID_P99_C11_002]
  title: string;
  // [FID_P99_C11_003]
  imageUrl: string;
  // [FID_P99_C11_004]
  description: string;
}

export interface IEmits {
  (e: 'close'): void;
  (e: 'update:visible', value: boolean): void;
}