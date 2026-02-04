export interface IProps {
  // [FID_P16_C10_001]
  packageId: string;
  // [FID_P16_C10_002]
  loading?: boolean;
  disabled?: boolean;
  type?: string;
  size?: string;
  plain?: boolean;
  round?: boolean;
  circle?: boolean;
  icon?: string;
  color?: string;
  tag?: string;
}

export interface IEmits {
  (e: 'click', payload: { packageId: string }): void;
}