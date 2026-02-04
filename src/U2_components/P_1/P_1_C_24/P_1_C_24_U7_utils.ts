// 定义 props 的类型接口，移除所有对 element-plus 内部模块的依赖
export interface UtilProps {
  type?: 'primary' | 'success' | 'info' | 'warning' | 'danger' | '';
  size?: 'large' | 'default' | 'small';
  truncated?: boolean;
  lineClamp?: string | number;
  tag?: string;
}

// useUtil 函数直接返回传入的 props
export function useUtil(props: UtilProps) {
  return {
    utilProps: props,
  };
}