import { reactive, CSSProperties } from 'vue';

export function useUI() {
  const layoutStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '218px',
    top: '448px',
    width: '205px',
    height: '30px',
    lineHeight: '23px',
    borderRadius: '15px',
    backgroundColor: 'rgba(146,146,146,0.3)',
    color: 'rgba(255,255,255,1)',
    fontSize: '16px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-regular',
    boxShadow: '0px 0px 20px 0px rgba(255,255,255,1)',
    zIndex: 3,
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  });

  return {
    layoutStyle,
  };
}