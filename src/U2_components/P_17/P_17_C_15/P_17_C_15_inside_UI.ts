import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_17_C_15_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '27px',

    top: '250px',

    width: '80px',

    height: '60px',

    zIndex: 2,

    cursor: 'pointer',

  });



  return { componentStyle };

}