import { computed, CSSProperties } from 'vue';

export function useText() {
  const dynamicTextStyle = computed((): CSSProperties => {
    return {
      lineHeight: '22px',
      color: 'rgba(255,255,255,1)',
      fontSize: '15px',
      textAlign: 'left',
      fontFamily: 'PingFangSC-regular',
      display: 'block',
      overflow: 'hidden',
    };
  });

  return { dynamicTextStyle };
}
