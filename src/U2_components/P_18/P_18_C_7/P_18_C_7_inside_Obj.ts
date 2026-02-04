import { Component } from 'vue';

export interface IProps {
  // [FID_P18_C7_002] 按钮禁用状态
  disabled?: boolean;
  // [FID_P18_C7_001] 提交中状态
  isLoading?: boolean;

  // Library Props
  size?: 'large' | 'default' | 'small';
  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  plain?: boolean;
  round?: boolean;
  circle?: boolean;
  icon?: string | Component;
  color?: string;
}