import { computed, CSSProperties } from 'vue';
import { IProps } from './P_4_C_11_inside_Obj';

export function useText(props: IProps) {
  const tag = computed(() => props.tag || 'div');

  const textClasses = computed(() => ({
    [`text--${props.type}`]: props.type,
    [`text--${props.size}`]: props.size,
    'is-truncated': props.truncated && !props.lineClamp,
  }));

  const textStyle = computed<CSSProperties>(() => {
    const style: CSSProperties = {};
    if (props.lineClamp) {
      style.overflow = 'hidden';
      style.textOverflow = 'ellipsis';
      style.display = '-webkit-box';
      style.webkitBoxOrient = 'vertical';
      style.webkitLineClamp = props.lineClamp;
    }
    return style;
  });

  return {
    tag,
    textStyle,
    textClasses,
  };
}