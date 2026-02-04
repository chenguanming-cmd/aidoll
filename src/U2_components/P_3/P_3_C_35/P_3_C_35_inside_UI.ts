import { computed, CSSProperties } from 'vue';
import { IProps } from './P_3_C_35_inside_Obj';

export function useUI(props: IProps) {
  const buttonStyle = computed<CSSProperties>(() => ({
    position: 'absolute',
    left: '25px',
    top: '663px',
    width: '391px',
    height: '55px',
    lineHeight: '55px',
    borderRadius: '15px',
    background: props.disabled 
        ? 'linear-gradient(180deg, rgba(100,100,100,1) 0%,rgba(50,50,50,1) 100%)' // Disabled color
        : 'linear-gradient(180deg, rgba(104,41,88,1) 0%,rgba(0,0,0,1) 100%)', // Active color
    color: 'rgba(255,255,255,1)',
    fontSize: '22px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-bold',
    zIndex: 6,
    cursor: props.disabled ? 'not-allowed' : 'pointer',
    opacity: props.disabled ? 0.6 : 1,
    transition: 'all 0.3s ease'
  }));

  // 修正：文字内容从 "Confirm Chapter" 改为 "Continue"
  const textContent = computed(() => 'Continue');

  return {
    buttonStyle,
    textContent,
  };
}