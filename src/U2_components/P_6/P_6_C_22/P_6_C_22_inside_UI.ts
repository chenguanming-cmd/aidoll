import { computed, CSSProperties } from 'vue';
import { IProps } from './P_6_C_22_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = computed((): CSSProperties => ({
    position: 'absolute',
    left: '365px',
    top: '0px',
    width: '80px',
    height: '80px',
    zIndex: 4,
    cursor: props.disabled ? 'not-allowed' : 'pointer',
    opacity: props.disabled ? 0.5 : 1,
    transition: 'opacity 0.2s ease',
  }));
  return { containerStyle };
}
