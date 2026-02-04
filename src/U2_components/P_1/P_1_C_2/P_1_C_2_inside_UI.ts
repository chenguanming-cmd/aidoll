import { computed, ref } from 'vue';

export function useUI() {
  const isHovered = ref(false);

  const layoutStyle = computed(() => {
    return {
      position: 'absolute' as const,
      left: '368px',
      top: '65px',
      width: '45px',
      height: '34.62px',
      zIndex: 3,
      border: 'none',
      background: 'transparent',
      padding: '0',
      cursor: 'pointer',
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