import { Component } from 'vue';

export interface IProps {
  label?: string;
  
  /**
   * [FID_P5_C6_001] 分支ID
   */
  branchId: string;
  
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