import { CSSProperties } from 'vue';

/**
 * @description P_7_C_2 组件（侧栏菜单）的容器样式生成逻辑
 * 这个函数负责整个 <ul> 列表的样式。
 */
export function useComponentStyles() {
  // Define as a plain object instead of a reactive one
  const componentStyle: CSSProperties = {
    // --- 基础布局 ---
    position: 'absolute',
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '50px',
    maxHeight: '370px',
    overflowY: 'auto',
    zIndex: 3,
  };

  return { componentStyle };
}