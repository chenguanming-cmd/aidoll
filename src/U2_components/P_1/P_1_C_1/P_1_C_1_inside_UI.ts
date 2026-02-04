import { computed } from 'vue';

export function useUI() {
  const layoutStyle = computed(() => {
    return {
      position: 'relative' as const,
      display: 'inline-block',
    };
  });

  return {
    layoutStyle,
  };
}