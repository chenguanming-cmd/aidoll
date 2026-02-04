import { computed } from 'vue';

export function useUI() {
  const layoutStyle = computed(() => {
    return {
      // 【修复】创建一个覆盖在 content-wrapper 上的透明层
      position: 'absolute' as const,
      top: '0',
      left: '0',
      width: '100%',
      height: '100%',
      zIndex: 10, // 确保在背景之上
      
      // 【关键】容器本身不响应点击，允许点击穿透到下方的人物/背景
      pointerEvents: 'none' as const, 
      
      // 移除 display: contents，因为它可能导致定位上下文丢失
      // display: 'contents', 
    };
  });

  return {
    layoutStyle,
  };
}