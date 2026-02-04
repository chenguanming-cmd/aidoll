import { computed, ref } from 'vue';

export function useUI() {
  const isHovered = ref(false);

  const layoutStyle = computed(() => {
    return {
      position: 'absolute' as const,
      
      // 【修复】对齐 P_1_C_12 (left:: 5px)，形成统一的右侧菜单栏
      left: '5px', 
      top: '410px', // 位于 P_1_C_12 (230px) 之下
      
      width: '92px', // 统一宽度与 C_12 保持一致 (原 90px 微调)
      height: '92px',
      
      zIndex: 10, // 确保在顶层
      
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      
      // 【关键】父级 P_1_C_18 设置了 pointer-events: none，这里必须设为 auto 才能点击
      pointerEvents: 'auto' as const,
      
      opacity: isHovered.value ? 1 : 0.8, 
      transition: 'opacity 0.3s ease', 
    };
  });

  const handleMouseenter = () => {
    isHovered.value = true;
  };

  const handleMouseleave = () => {
    isHovered.value = false;
  };

  return {
    layoutStyle,
    handleMouseenter,
    handleMouseleave,
  };
}