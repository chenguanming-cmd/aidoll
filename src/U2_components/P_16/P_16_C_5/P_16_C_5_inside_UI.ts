import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  const baseStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '15px',
    top: '50px',
    width: '45px',
    height: '16px',
    zIndex: 3,
  });
  
  const defaultTextStyle: CSSProperties = {
    lineHeight: '16px',
    color: 'rgba(153,153,153,1)',
    fontSize: '25px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-bold',
    transition: 'color 0.3s, font-size 0.3s',
  };
  
  const selectedTextStyle: CSSProperties = {
    color: 'rgba(255, 255, 255, 1)',
    fontSize: '30px',
  };
  
  return { baseStyle, defaultTextStyle, selectedTextStyle };
}
