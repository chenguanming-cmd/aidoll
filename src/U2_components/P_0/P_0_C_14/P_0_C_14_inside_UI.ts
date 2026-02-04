import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_14_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '50%',

    transform: 'translateX(-50%)',

    bottom: '50px',

    width: 'auto',

    height: 'auto',

    textAlign: 'center',

    zIndex: 1,

  });



  return { componentStyle };

}