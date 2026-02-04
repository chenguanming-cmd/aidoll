import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_15_C_5_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '195px',
    textAlign: 'center',
    top: '0px',

    width: '200px',

    height: '20px',

    zIndex: 1,

  });



  return { componentStyle };

}