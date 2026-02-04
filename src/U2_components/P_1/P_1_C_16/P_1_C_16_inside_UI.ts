import { computed, ref } from 'vue';

export function useUI() {
  const isHovered = ref(false);

  const layoutStyle = computed(() => {
    return {
      position: 'absolute' as const,
      // 保持原有位置坐标
      left: '361px',
      top: '425px',
      width: '55px',
      height: '74.25px',
      // 【关键修改】提升层级到 10，确保不被背景和遮罩遮挡，与 P_1_C_12 保持一致
      zIndex: 10, 
      // 【优化】增加 Flex 布局确保图片居中，与 P_1_C_12 保持一致
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      opacity: isHovered.value ? 1 : 0.7, 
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