import { Component } from 'vue';

type ButtonType = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'text' | '';
type ButtonSize = 'large' | 'default' | 'small';

export interface IProps {
  // [FID_P4_C15_001]
  disabled?: boolean;
  
  size?: ButtonSize;
  type?: ButtonType;
  plain?: boolean;
  round?: boolean;
  circle?: boolean;
  loading?: boolean;
  icon?: string | Component;
  color?: string;
}

export type Emits = {
  (e: 'click', event: MouseEvent): void;
};