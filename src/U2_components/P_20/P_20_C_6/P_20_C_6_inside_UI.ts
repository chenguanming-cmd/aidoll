import { reactive, computed, CSSProperties } from 'vue';

import { IProps } from './P_20_C_6_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = computed((): CSSProperties => {

    return {

      position: 'absolute',

      left: '0px',

      top: '0px',

      width: '440px',

      height: '956px',

      zIndex: 5,

    };

  });



  return { componentStyle };

}