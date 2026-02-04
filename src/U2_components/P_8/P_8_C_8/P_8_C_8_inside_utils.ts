import { computed, CSSProperties } from 'vue';

import { IProps } from './P_8_C_8_inside_Obj';



export function useText(props: IProps) {

  const tag = computed(() => props.tag || 'span');



  const textStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      lineHeight: '19px',

      color: 'rgba(251,95,202,1)',

      fontSize: '13px',

      textAlign: 'right',

      fontFamily: 'PingFangSC-regular',

      minWidth: '16px', // To accommodate text align right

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