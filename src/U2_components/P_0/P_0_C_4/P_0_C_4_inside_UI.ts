import { computed, CSSProperties, ComputedRef } from 'vue';
import { IProps } from './P_0_C_4_inside_Obj';

export function useComponentStyles(props: IProps, isDisabled: ComputedRef<boolean>) {
  const buttonStyle = computed((): CSSProperties => {
    const style: CSSProperties = {
      position: 'absolute', // 关键：悬浮布局
      right: '4px',
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: 2,
      width: '91px',
      height: '39px',
      lineHeight: '39px',
      borderRadius: '10px',
      background: 'linear-gradient(180deg, rgba(169,130,157,1) 0%,rgba(0,0,0,1) 100%)',
      color: 'rgba(255,225,246,1)',
      fontSize: '12px',
      textAlign: 'center',
      fontFamily: 'Ubuntu-bold',
      border: 'none',
      cursor: 'pointer',
      outline: 'none',
      transition: 'opacity 0.3s',
    };
    if (isDisabled.value) {
      style.cursor = 'not-allowed';
      style.opacity = 0.6;
    }
    return style;
  });
  return { buttonStyle };
}