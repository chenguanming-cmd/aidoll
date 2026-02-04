import { computed } from 'vue';

export function useUI() {
  const layoutStyle = computed(() => {
    return {
      position: 'absolute',
      left: '0px',
      top: '680px', 
      width: '100%',
      height: '28px',
      zIndex: 3,
      color: '#FFFFFF',
      fontSize: '22px',
      textAlign: 'center' as const,
      fontFamily: 'PingFangSC-Semibold',
    };
  });

  return {
    layoutStyle,
  };
}