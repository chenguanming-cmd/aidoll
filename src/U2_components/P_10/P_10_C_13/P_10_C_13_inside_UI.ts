import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_10_C_13_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '127px',

    top: '173px',

    width: '90px',

    height: '175px',

    zIndex: 1,

    objectFit: 'cover',

  });



  return { componentStyle };

}