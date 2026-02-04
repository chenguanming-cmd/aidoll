import { reactive, computed, CSSProperties } from 'vue';
import { IProps } from './P_6_C_29_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '10px',
    top: '3px',
    width: '48px',
    height: '48px',
    zIndex: 4,
    cursor: props.disabled ? 'not-allowed' : 'pointer',
    opacity: props.disabled ? 0.5 : 1,
  });

  return {
    containerStyle,
  };
}