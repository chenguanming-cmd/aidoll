import { computed, CSSProperties } from 'vue';

import { IProps } from './P_8_C_5_inside_Obj';



export function useText(props: IProps) {

  const tag = computed(() => props.tag || 'div');



  const textStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      lineHeight: '19px',

      color: 'rgba(255,255,255,1)',

      fontSize: '13px',

      textAlign: 'left',

      fontFamily: 'PingFangSC-regular',

      whiteSpace: 'pre-wrap', // To respect newlines in the biography string

      wordBreak: 'break-word',

    };

    if (props.lineClamp) {

      style.display = '-webkit-box';

      style.webkitBoxOrient = 'vertical';

      style.webkitLineClamp = props.lineClamp;

      style.overflow = 'hidden';

      style.textOverflow = 'ellipsis';

      style.whiteSpace = 'normal'; // Override pre-wrap for line-clamp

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

      style.whiteSpace = 'nowrap';

    }

    return classes;

  });



  return { tag, textStyle, textClasses };

}