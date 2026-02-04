export interface IProps {
  // [FID_P99_C20_001]
  visible: boolean;
  // [FID_P99_C20_002]
  title: string;
  // [FID_P99_C20_003]
  buttonText: string;
  // [FID_P99_C20_004]
  imageUrl: string;
}

export interface IEmits {
  (e: 'close'): void;
  (e: 'action'): void;
}