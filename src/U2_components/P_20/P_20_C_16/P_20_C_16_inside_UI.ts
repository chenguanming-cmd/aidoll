import { computed, CSSProperties } from 'vue';

import { IProps } from './P_20_C_16_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = computed((): CSSProperties => {

    return {

      position: 'absolute',

      left: '117px',

      top: '867px',

      width: '40px',

      height: '40px',

      zIndex: 8,

    };

  });



  return { componentStyle };

}