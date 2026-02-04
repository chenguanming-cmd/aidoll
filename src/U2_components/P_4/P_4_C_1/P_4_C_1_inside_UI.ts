import { computed, CSSProperties } from 'vue';

export function useComponentStyles() {
  const componentStyle = computed((): CSSProperties => ({
    position: 'absolute',
    left: '0px',
    top: '157px',
    width: '100%',
    height: '70px',
    lineHeight: '70px',
    color: 'rgba(210,185,150,1)',
    fontSize: '50px',
    textAlign: 'center',
    boxShadow: '0px 0px 20px 0px rgba(0,0,0,1)',
    fontFamily: 'AutumnFlowers-regular',
    zIndex: 2,
  }));

  return {
    componentStyle,
  };
}