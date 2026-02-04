import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  const baseStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '15px',
    top: '100px',
    width: '26px',
    height: '19px',
    zIndex: 3,
  });

  const defaultTextStyle: CSSProperties = {
    lineHeight: '19px',
    color: 'rgba(153,153,153,1)',
    fontSize: '25px',
    textAlign: 'left',
    fontFamily: 'PingFangSC-regular',
    transition: 'color 0.3s',
  };

  const selectedTextStyle: CSSProperties = {
    color: 'rgba(255, 255, 255, 1)',
  };

  return { baseStyle, defaultTextStyle, selectedTextStyle };
}
