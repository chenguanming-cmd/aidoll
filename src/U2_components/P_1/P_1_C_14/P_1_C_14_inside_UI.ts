import { computed, ref } from 'vue';

export function useUI() {
  const isHovered = ref(false);

  const layoutStyle = computed(() => {
    return {
      position: 'absolute' as const,
      left: '346px',
      top: '325px',
      width: '90px',
      height: '90px',
      zIndex: 3,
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