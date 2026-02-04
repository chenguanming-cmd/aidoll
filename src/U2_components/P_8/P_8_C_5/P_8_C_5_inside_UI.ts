import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_8_C_5_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '261px',

    top: '95px',

    width: '106px',

    height: '139px',

    zIndex: 2,

  });



  return { componentStyle };

}