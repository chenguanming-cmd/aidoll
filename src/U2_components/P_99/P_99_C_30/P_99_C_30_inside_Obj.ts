export interface IProps {
  // [FID_P99_C30_001]
  diamondCount?: number;
  // [FID_P99_C30_002]
  energyCount?: number;
  // [FID_P99_C30_003]
  showHomeButton?: boolean;
}

export interface IEmits {
  (e: 'navigate', payload: { destination: string }): void;
}