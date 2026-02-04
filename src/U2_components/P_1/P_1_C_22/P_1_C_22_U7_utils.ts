// 定义 props 的类型接口
export interface UtilProps {
  direction?: 'horizontal' | 'vertical';
}

// useUtil 函数直接返回传入的 props
export function useUtil(props: UtilProps) {
  return {
    utilProps: props,
  };
}