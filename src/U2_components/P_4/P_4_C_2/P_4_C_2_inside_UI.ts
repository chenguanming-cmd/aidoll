import { computed, CSSProperties } from 'vue';
import { IProps } from './P_4_C_2_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = computed((): CSSProperties => ({
    position: 'absolute',
    left: '0',
    top: '0',
    width: '100%',
    height: '100%',
    // overflow 默认是 'visible'，不再需要设置
  }));

  return {
    componentStyle,
  };
}