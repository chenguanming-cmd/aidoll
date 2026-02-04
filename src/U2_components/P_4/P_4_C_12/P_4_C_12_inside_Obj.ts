import { Component } from 'vue';

type ButtonType = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'text' | '';
type ButtonSize = 'large' | 'default' | 'small';

export interface IProps {
  label?: string;
  
  // [FID_P4_C12_001]
  disabled?: boolean;
  
  size?: ButtonSize;
  type?: ButtonType;
  plain?: boolean;
  round?: boolean;
  circle?: boolean;
  loading?: boolean;
  icon?: string | Component;
  color?: string;
  tag?: string | Component;
}

export type Emits = {
  (e: 'click', event: MouseEvent): void;
};