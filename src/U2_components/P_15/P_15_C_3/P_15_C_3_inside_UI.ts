import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_15_C_3_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '105px',
    textAlign: 'center',
    top: '0px',

    width: '34px',

    height: '20px',

    zIndex: 1,

  });



  return { componentStyle };

}