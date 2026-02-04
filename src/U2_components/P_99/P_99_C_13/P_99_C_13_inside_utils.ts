import { computed, CSSProperties } from 'vue';

import { IProps } from './P_99_C_13_inside_Obj';



export function useText(props: IProps) {

  const tag = computed(() => props.tag || 'p');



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

    const classes: string[] = [];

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