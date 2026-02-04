import { computed, type CSSProperties } from 'vue';

export function useUl() {
  const containerStyle = computed<CSSProperties>(() => ({
    position: 'absolute',
    top: '0px',
    left: '0px',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    pointerEvents: 'none',
    background: 'transparent',
    zIndex: 6,
  }));
  return { containerStyle };
}
