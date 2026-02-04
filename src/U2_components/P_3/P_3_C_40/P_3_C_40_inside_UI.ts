import { computed, CSSProperties } from 'vue';
import { IProps } from './P_3_C_40_inside_Obj';

const elementStyle: CSSProperties = {
  position: 'absolute',
  left: '44px',
  top: '626px',
  width: '350px',
  height: '66px',
  lineHeight: '66px',
  borderRadius: '15px',
  background: 'radial-gradient(0.5% 0.5% at 50% 50%, rgba(164,0,113,1) 0%,rgba(72,18,56,0) 100%)',
  color: 'rgba(255,255,255,1)',
  fontSize: '16px',
  textAlign: 'center',
  boxShadow: '0px 0px 20px 0px rgba(171,171,171,1)',
  fontFamily: 'PingFangSC-regular',
  zIndex: 6,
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