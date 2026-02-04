// P_1_C_32_U7_utils.ts
import { Component } from 'vue';

// Defines the props interface for the matched library component CL_9 (Button).
export interface CL_9_Props {
  size?: 'large' | 'default' | 'small';
  type?: 'default' | 'primary' | 'success' | 'warning' | 'info' | 'danger' | 'text' | '';
  disabled?: boolean;
  icon?: string | Component;
  nativeType?: 'button' | 'submit' | 'reset';
  loading?: boolean;
  loadingIcon?: string | Component;
  plain?: boolean;
  text?: boolean;
  link?: boolean;
  bg?: boolean;
  autofocus?: boolean;
  round?: boolean;
  circle?: boolean;
  color?: string;
  dark?: boolean;
  autoInsertSpace?: boolean;
  tag?: string | Component;
}