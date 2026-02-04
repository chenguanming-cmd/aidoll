import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_15_C_2_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '5px',
    textAlign: 'center',
    top: '0px',

    width: '73px',

    height: '20px',

    zIndex: 1,

  });



  return { componentStyle };

}