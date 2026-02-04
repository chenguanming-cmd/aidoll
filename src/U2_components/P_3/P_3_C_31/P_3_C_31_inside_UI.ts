import { reactive, CSSProperties } from 'vue';

export function useUI() {
  // Placeholder styles for the branch question (Element P_3_E_25)
  const layoutStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '45px',
    right: '45px',
    top: '320px',
    height: '40px',
    lineHeight: '40px',
    color: 'rgba(255,255,255,1)',
    fontSize: '20px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-bold',
    zIndex: 4,
  });
  
  return {
      layoutStyle,
  };
}