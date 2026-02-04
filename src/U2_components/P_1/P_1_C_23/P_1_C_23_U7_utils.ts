import type { Component } from 'vue';

// 定义 props 的类型接口，移除所有对 element-plus 内部模块的依赖
export interface UtilProps {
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

// useUtil 函数现在直接返回传入的 props，供模板中的 v-bind 使用
export function useUtil(props: UtilProps) {
  return {
    utilProps: props,
  };
}