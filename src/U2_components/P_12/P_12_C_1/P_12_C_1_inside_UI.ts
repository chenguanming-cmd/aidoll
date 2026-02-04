import { computed } from 'vue';

export function useUI() {
  const componentStyle = computed(() => ({
    position: 'absolute' as const,
    left: '170px',
    top: '120px', // 根据 P_12 布局调整位置
    width: '100px',
    height: '100px',
    zIndex: 5,
    cursor: 'pointer',
    borderRadius: '50%',
    border: '2px solid rgba(255, 255, 255, 0.2)',
  }));

  return {
    componentStyle,
  };
}