export interface IProps {
  // [FID_P99_C42_001]
  visible: boolean;
  // [FID_P99_C42_003]
  imageUrl?: string;
  // [FID_P99_C42_002]
  description: string;
}

export interface IEmits {
  (e: 'close'): void;
  (e: 'update:visible', value: boolean): void;
}