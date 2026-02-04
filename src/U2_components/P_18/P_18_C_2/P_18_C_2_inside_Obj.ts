import { Component } from 'vue';
export interface IProps {
  // [FID_P18_C2_001] 问题描述输入值
  value: string;
  // [FID_P18_C2_002] 错误提示信息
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