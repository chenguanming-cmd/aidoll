import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_8_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '356px',

    top: '560px',

    width: '73px',

    height: '20px',

    zIndex: 1,

  });



  return { componentStyle };

}