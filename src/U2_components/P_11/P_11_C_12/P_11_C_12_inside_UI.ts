import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_11_C_12_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '39px',

    top: '707px',

    width: '33px',

    height: '44px',

    zIndex: 2,

  });



  return { componentStyle };

}