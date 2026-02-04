import { computed, CSSProperties } from 'vue';
import { IProps } from './P_5_C_1_inside_Obj';

export function useText(props: IProps) {
  const tag = computed(() => props.tag || 'div');

  const textStyle = computed((): CSSProperties => {
    const style: CSSProperties = {
      lineHeight: '70px',
      color: 'rgba(210,185,150,1)',
      fontSize: '50px',
      textAlign: 'center',
      fontFamily: 'AutumnFlowers-regular',
    };
    if (props.lineClamp) {
      style.display = '-webkit-box';
      style.webkitBoxOrient = 'vertical';
      style.webkitLineClamp = props.lineClamp;
      style.overflow = 'hidden';
      style.textOverflow = 'ellipsis';
    }
    return style;
  });

  const textClasses = computed(() => {
    const classes = [];
    if (props.type) {
      classes.push(`text-type--${props.type}`);
    }
    if (props.size) {
      classes.push(`text-size--${props.size}`);
    }
    if (props.truncated) {
      classes.push('is-truncated');
    }
    return classes;
  });

  return { tag, textStyle, textClasses };
}