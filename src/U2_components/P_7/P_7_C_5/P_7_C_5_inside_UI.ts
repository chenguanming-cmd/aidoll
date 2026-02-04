import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_7_C_5_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '27px',

    top: '795px',

    width: '35px',

    height: '35px',

    zIndex: 2,

    cursor: 'pointer',

  });



  return { componentStyle };

}