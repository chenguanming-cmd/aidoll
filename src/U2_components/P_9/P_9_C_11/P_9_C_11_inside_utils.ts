import { computed, CSSProperties } from 'vue';

import { IProps } from './P_9_C_11_inside_Obj';



export function useText(props: IProps) {

  const tag = computed(() => props.tag || 'div');



  const textStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      lineHeight: '19px',

      backgroundColor: 'rgba(0,0,0,0.5)',

      color: 'rgba(210,185,150,1)',

      fontSize: '13px',

      textAlign: 'center',

      fontFamily: 'PingFangSC-regular',

      width: '100%',

      height: '100%',

      display: 'flex',

      alignItems: 'center',

      justifyContent: 'center',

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

      // Add styles for truncation if not covered by line-clamp

      Object.assign(textStyle.value, {

        whiteSpace: 'nowrap',

        overflow: 'hidden',

        textOverflow: 'ellipsis',

      });

    }

    return classes;

  });



  return { tag, textStyle, textClasses };

}