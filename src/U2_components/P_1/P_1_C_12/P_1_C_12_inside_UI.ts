import { computed, ref } from 'vue';

export function useUI() {
  const isHovered = ref(false);
  const layoutStyle = computed(() => {
    return {
      position: 'absolute' as const,
      top: '230px',
      right: '4px',
      width: '92px',
      height: '92px',
      zIndex: 10,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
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