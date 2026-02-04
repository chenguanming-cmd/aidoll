import { computed, CSSProperties } from 'vue';
import { IProps } from './P_3_C_48_inside_Obj';

// 选项 2 的位置 (Top 增加 70px)
const elementStyle: CSSProperties = {
  position: 'absolute',
  left: '44px',
  top: '670px', // 600 + 60 + 10
  width: '350px',
  height: '60px',
  lineHeight: '60px',
  borderRadius: '15px',
  background: 'radial-gradient(0.5% 0.5% at 50% 50%, rgba(164,0,113,1) 0%,rgba(72,18,56,0) 100%)',
  color: 'rgba(255,255,255,1)',
  fontSize: '16px',
  textAlign: 'center',
  boxShadow: '0px 0px 20px 0px rgba(171,171,171,1)',
  fontFamily: 'PingFangSC-regular',
  zIndex: 10,
  border: 'none',
  cursor: 'pointer',
};

export function useButtonStyles(props: IProps) {
  const buttonStyle = computed(() => elementStyle);
  const buttonClasses = computed(() => [
    'button',
    { 'is-disabled': props.disabled },
  ]);
  return {
    buttonStyle,
    buttonClasses,
  };
}