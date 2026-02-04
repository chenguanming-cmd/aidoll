import { Component } from 'vue';
export interface IProps {
  // [FID_P18_C5_001] 备注输入值
  value: string;

  // Library Props
  type?: 'text' | 'textarea';
  clearable?: boolean;
  disabled?: boolean;
  prefixIcon?: string | Component;
  suffixIcon?: string | Component;
  autosize?: boolean | { minRows?: number, maxRows?: number };
}