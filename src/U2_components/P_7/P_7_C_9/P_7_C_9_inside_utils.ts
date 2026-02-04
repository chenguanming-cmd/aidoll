import { computed, CSSProperties } from 'vue';

import { IProps } from './P_7_C_9_inside_Obj';



export function useText(props: IProps) {

  const tag = computed(() => props.tag || 'div');



  const textStyle = computed((): CSSProperties => {

    const style: CSSProperties = {};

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

    const classes = ['custom-text'];

    if (props.type) {

      classes.push(`text--${props.type}`);

    }

    if (props.size) {

      classes.push(`text--${props.size}`);

    }

    if (props.truncated && !props.lineClamp) {

      classes.push('is-truncated');

    }

    return classes;

  });



  return { tag, textStyle, textClasses };

}