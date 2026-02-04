import { reactive, computed, CSSProperties } from 'vue';
import { IProps } from './P_6_C_27_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '317px',
    top: '25px',
    width: '40px',
    height: '40px',
    zIndex: 4,
    cursor: props.disabled ? 'not-allowed' : 'pointer',
    opacity: props.disabled ? 0.5 : 1,
  });

  return {
    containerStyle,
  };
}