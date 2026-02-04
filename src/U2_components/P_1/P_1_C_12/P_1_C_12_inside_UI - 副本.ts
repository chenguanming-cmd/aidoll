import { computed } from 'vue';

export function useUI() {
  const layoutStyle = computed(() => {
    return {
      position: 'absolute' as const,
      top: '230px',
      right: '7px',
      width: '85px',
      height: '85px',
      zIndex: 10,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
    };
  });

  return {
    layoutStyle,
  };
}