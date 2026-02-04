import { computed, CSSProperties } from 'vue';

export function useComponentStyles() {
  const componentStyle = computed((): CSSProperties => ({
    position: 'absolute',
    left: '0px',
    top: '763px',
    width: '100%',
    height: '23px',
    lineHeight: '23px',
    color: 'rgba(255,255,255,1)',
    fontSize: '16px',
    textAlign: 'center',
    background: 'radial-gradient(35% 50% at 50% 50%, rgba(0,0,0,1) 0%,rgba(0,0,0,0) 100%)',
    fontFamily: 'PingFangSC-regular',
    zIndex: 8,
  }));

  return {
    componentStyle,
  };
}