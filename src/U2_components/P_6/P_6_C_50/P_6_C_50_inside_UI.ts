import { computed, type CSSProperties } from 'vue';

export function useUI() {
  const containerStyle = computed<CSSProperties>(() => ({
    position: 'absolute',
    inset: '0',
    pointerEvents: 'none',
    zIndex: 7,
    background: 'transparent',
  }));
  return { containerStyle };
}
