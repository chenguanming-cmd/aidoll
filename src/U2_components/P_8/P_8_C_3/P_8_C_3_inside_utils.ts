import { computed, CSSProperties } from 'vue';

import { IProps } from './P_8_C_3_inside_Obj';



export function useText(props: IProps) {

  const tag = computed(() => props.tag || 'span');



  const textStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      lineHeight: '23px',

      color: 'rgba(255,255,255,1)',

      fontSize: '16px',

      textAlign: 'left',

      fontFamily: 'PingFangSC-regular',

      display: 'block', // To apply width/height correctly

      overflow: 'hidden',

    };

    if (props.lineClamp) {

      style.display = '-webkit-box';

      style.webkitBoxOrient = 'vertical';

      style.webkitLineClamp = props.lineClamp;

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

      // For .is-truncated, you might need global CSS like:

      // .is-truncated {

      //   white-space: nowrap;

      //   text-overflow: ellipsis;

      // }

    }

    return classes;

  });



  return { tag, textStyle, textClasses };

}