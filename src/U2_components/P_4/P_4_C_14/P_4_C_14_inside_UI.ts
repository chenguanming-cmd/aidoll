import { computed, CSSProperties } from 'vue';
import { IProps } from './P_4_C_14_inside_Obj';

export function useComponentStyles(props: IProps) {
  const layoutStyle = computed((): CSSProperties => ({
    position: 'absolute',
    left: '30px',
    top: '587px',
    width: '30px',
    height: '30px',
    zIndex: 9,
    cursor: 'pointer',
  }));

  return {
    layoutStyle,
  };
}