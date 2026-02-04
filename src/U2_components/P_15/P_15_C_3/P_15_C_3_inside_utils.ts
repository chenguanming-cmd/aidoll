import { computed, CSSProperties } from 'vue';

import { IProps } from './P_15_C_3_inside_Obj';



export function useText(props: IProps) {

  const tag = computed(() => props.tag || 'div');



  const textStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      lineHeight: '20px',

      color: 'rgba(184,184,184,1)',

      fontSize: '14px',

      textAlign: 'center',

      fontFamily: 'PingFangSC-regular',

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