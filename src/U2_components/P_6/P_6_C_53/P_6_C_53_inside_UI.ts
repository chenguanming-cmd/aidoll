import { computed, CSSProperties } from 'vue';
import { IProps } from './P_6_C_53_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = computed<CSSProperties>(() => ({
    position: 'absolute',
    left: props.left,
    top: props.top,
    width: props.width,
    height: props.height,
    borderRadius: props.borderRadius,
    // v-if 已经处理了显隐，这里可以省略 display
  }));

  return { containerStyle };
}
