import { reactive, computed } from 'vue';

export function useUI() {
  const rawStyle = {
    left: '28px',
    top: '157px',
    width: '58px',
    height: '58px',
    zIndex: 4,
	border: '2px solid rgba(187,187,187,1)',
    position: 'absolute' as const,
  };

  const layoutStyle = computed(() => rawStyle);

  return {
    layoutStyle,
  };
}