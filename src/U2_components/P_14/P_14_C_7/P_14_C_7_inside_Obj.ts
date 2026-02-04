import { Component } from 'vue';

export interface IProps {
  // FID_P14_C7_001
  destination: string;
  label?: string;
  size?: 'large' | 'default' | 'small';
  type?: 'primary' | 'success' | 'warning' | 'danger' | '';
  plain?: boolean;
  round?: boolean;
  circle?: boolean;
  loading?: boolean;
  disabled?: boolean;
  icon?: string | Component;
  color?: string;
  tag?: string | Component;
}

export type IEmits = (e: 'click', payload: { destination: string }) => void;