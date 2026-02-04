import { computed } from 'vue';

export function useUI() {
  const badgeStyle = computed(() => {
    return {
      position: 'absolute',
      top: '0px',
      right: '0px',
      transform: 'translate(25%, -25%)',
      zIndex: 4,
    };
  });

  return {
    badgeStyle,
  };
}