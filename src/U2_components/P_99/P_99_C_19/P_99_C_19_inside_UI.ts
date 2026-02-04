import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_99_C_19_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '170px',

    top: '105px',

    width: '50px',

    height: '50px',

    // backgroundColor: 'rgba(255,255,255,1)',

    zIndex: 51,

  });



  return { componentStyle };

}