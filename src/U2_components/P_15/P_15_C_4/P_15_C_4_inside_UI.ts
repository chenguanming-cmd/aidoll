import { computed, CSSProperties } from 'vue';

import { IProps } from './P_15_C_4_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      position: 'absolute',

      left: '197px',

      top: '0px',

      width: '20px',

      height: '20px',

      zIndex: 1,

      objectFit: 'contain',

    };



    if (props.size) {

      const sizeStr = typeof props.size === 'number' ? `${props.size}px` : props.size;

      style.width = sizeStr;

      style.height = sizeStr;

    }



    return style;

  });



  return { componentStyle };

}