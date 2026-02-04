import { reactive } from 'vue';

export function useUI() {
  const uiElement = reactive({
    id: 'P_1_E_7',
    style: {
      left: '67px',
      top: '80px',
      width: '78px',
      height: '28px',
      lineHeight: '28px',
      color: 'rgba(210,185,150,1)',
      fontSize: '20px',
      textAlign: 'left' as const,
      fontFamily: 'PingFangSC-regular',
      zIndex: 5,
      position: 'absolute' as const,
    },
    textContent: ': 99,999',
  });

  return {
    uiElement,
  };
}