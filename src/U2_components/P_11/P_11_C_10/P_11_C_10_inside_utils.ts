import { computed, CSSProperties } from 'vue';

import { IProps } from './P_11_C_10_inside_Obj';



export function useText(props: IProps) {

  const tag = computed(() => props.tag || 'p');



  const displayText = computed(() => props.text || 'None');



  const textStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      lineHeight: '21px',

      color: 'rgba(255,255,255,1)',

      fontSize: '15px',

      textAlign: 'left',

      fontFamily: 'Ubuntu-light',

      margin: 0,

      overflow: 'hidden',

    };

    if (props.lineClamp) {

      style.display = '-webkit-box';

      style.webkitBoxOrient = 'vertical';

      style.webkitLineClamp = props.lineClamp;

      style.textOverflow = 'ellipsis';

    } else if (props.truncated) {

        style.textOverflow = 'ellipsis';

        style.whiteSpace = 'nowrap';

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



  return { tag, displayText, textStyle, textClasses };

}