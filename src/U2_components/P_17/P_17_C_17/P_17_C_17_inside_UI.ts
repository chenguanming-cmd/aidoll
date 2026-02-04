import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_17_C_17_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '0px',

    top: '0px',

    width: '451px',

    height: '876px',

    zIndex: 1,

  });



  return { componentStyle };

}