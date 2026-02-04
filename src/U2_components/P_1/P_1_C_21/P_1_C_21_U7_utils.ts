import type { Component } from 'vue';


export interface UtilProps {
  value?: any;
  size?: 'large' | 'default' | 'small';
  disabled?: boolean;
  type?: 'default' | 'primary' | 'success' | 'warning' | 'info' | 'danger' | 'text' | '';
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

export function useUtil(props: UtilProps) {
  return {
    utilProps: props,
  };
}