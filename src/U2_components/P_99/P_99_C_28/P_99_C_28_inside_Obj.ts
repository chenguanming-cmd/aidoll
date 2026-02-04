export interface IProps {
  disabled: any;
  isError: any;
  // [FID_P99_C28_001]
  modelValue: string;
  placeholder?: string;
}

export interface IEmits {
  (e: 'update:modelValue', value: string): void;
}