import { Component } from 'vue';
export interface IProps {
  // [FID_P18_C1_001] 订单编号输入值
  value: string;
  // [FID_P18_C1_002] 错误提示信息
  error?: string;

  // Library Props
  type?: 'text' | 'textarea' | 'password';
  clearable?: boolean;
  showPassword?: boolean;
  disabled?: boolean;
  prefixIcon?: string | Component;
  suffixIcon?: string | Component;
  autosize?: boolean | { minRows?: number, maxRows?: number };
}