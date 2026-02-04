import { computed, type CSSProperties } from 'vue';

export function useUI() {
  const containerStyle = computed<CSSProperties>(() => ({
    position: 'absolute',
    inset: '0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'transparent',
    pointerEvents: 'none', // 透明底不挡交互
    zIndex: 9,
  }));
  return { containerStyle };
}
