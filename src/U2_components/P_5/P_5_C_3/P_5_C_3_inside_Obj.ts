import { Component } from 'vue';

export interface IProps {
  /**
   * [FID_P5_C3_001] 按钮文本
   */
  label?: string;
  
  disabled?: boolean;
  size?: 'large' | 'default' | 'small';
  type?: 'primary' | 'success' | 'warning' | 'danger';
  plain?: boolean;
  round?: boolean;
  circle?: boolean;
  loading?: boolean;
  icon?: string | Component;
  color?: string;
  tag?: string | Component;
}