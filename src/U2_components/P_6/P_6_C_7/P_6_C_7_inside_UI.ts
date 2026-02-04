import { reactive, CSSProperties } from 'vue';

export function useUI() {
  const elementStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '105px', 
    top: '135px', 
    width: 'auto',
    minWidth: '33px',
    height: '15px',
    lineHeight: '15px',
    color: 'rgba(255, 204, 239, 1)',
    fontSize: '13px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-regular',
    zIndex: 3,
  });

  return {
    elementStyle,
  };
}