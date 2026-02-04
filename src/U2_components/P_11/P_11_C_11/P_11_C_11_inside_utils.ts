import { computed, CSSProperties } from 'vue';

import { IProps } from './P_11_C_11_inside_Obj';



export function useText(props: IProps) {

  const tag = computed(() => props.tag || 'div');



  const textStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      lineHeight: '35px',

      color: 'rgba(210,185,150,1)',

      fontSize: '16px',

      textAlign: 'center',

      fontFamily: 'PingFangSC-regular',

      overflow: 'hidden',

    };



    if (props.lineClamp) {

      style.display = '-webkit-box';

      style.webkitBoxOrient = 'vertical';

      style.webkitLineClamp = props.lineClamp;

      style.textOverflow = 'ellipsis';

      style.whiteSpace = 'normal';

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



  return { tag, textStyle, textClasses };

}