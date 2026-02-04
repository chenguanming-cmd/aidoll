import { reactive, CSSProperties } from 'vue';

export function useUI() {
  const textStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '105px', 
    top: '230px', 
    width: '39px',
    height: '15px',
    minWidth: '33px',
    lineHeight: '15px',
    color: 'rgba(210,185,150,1)',
    fontSize: '13px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-regular',
    zIndex: 3,
  });

  return {
    textStyle,
  };
}