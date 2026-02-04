import { computed } from 'vue';

export function useUI() {
  const badgeStyle = computed(() => {
    return {
      position: 'absolute',
      top: '0px',
      right: '0px',
      transform: 'translate(50%, -50%)',
      zIndex: 3
    };
  });

  return {
    badgeStyle,
  };
}