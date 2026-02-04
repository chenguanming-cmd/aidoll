import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_14_C_6_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '28px',

    top: '298px',

    width: '347px',

    height: '395px',

    zIndex: 2,

    overflowY: 'auto', 

  });



  return { componentStyle };

}