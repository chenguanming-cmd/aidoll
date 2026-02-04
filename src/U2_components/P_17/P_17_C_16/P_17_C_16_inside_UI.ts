import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_17_C_16_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '350px',

    top: '139px',

    width: '90px',

    height: '90px',

    zIndex: 2,

    cursor: 'pointer',

  });



  return { componentStyle };

}