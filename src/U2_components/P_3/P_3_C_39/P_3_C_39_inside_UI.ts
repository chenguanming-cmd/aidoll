import { computed, CSSProperties } from 'vue';

const elementStyle: CSSProperties = {
  position: 'absolute',
  left: '2px',
  top: '565px',
  width: '437px',
  height: '23px',
  lineHeight: '23px',
  color: 'rgba(255,255,255,1)',
  fontSize: '16px',
  textAlign: 'center',
  // boxShadow: '0px 0px 10px 0px rgba(0,0,0,1)',
  fontFamily: 'PingFangSC-regular',
  zIndex: 6,
};

export function useTextStyles() {
  const textStyle = computed(() => elementStyle);

  return {
    textStyle,
  };
}