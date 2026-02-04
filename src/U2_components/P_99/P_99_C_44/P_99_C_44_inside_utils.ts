import { computed, CSSProperties } from 'vue';

import { IProps } from './P_99_C_44_inside_Obj';



export function useText(props: IProps) {

  const tag = computed(() => props.tag || 'span');



  const textStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      lineHeight: '21px',

      color: 'rgba(255,255,255,1)',

      fontSize: '15px',

      textAlign: 'center',

      fontFamily: 'PingFangSC-regular',

      display: 'inline-block', // To apply width/height

      whiteSpace: 'normal',

      overflow: 'hidden',

      textOverflow: 'ellipsis',

    };



    if (props.truncated) {

      style.whiteSpace = 'nowrap';

    }



    if (props.lineClamp) {

      style.display = '-webkit-box';

      style.webkitBoxOrient = 'vertical';

      style.webkitLineClamp = props.lineClamp;

      style.whiteSpace = 'normal';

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