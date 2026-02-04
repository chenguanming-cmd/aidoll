import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_8_C_3_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '261px',

    top: '0px',

    width: '125px',

    height: '23px',

    zIndex: 2,

  });



  return { componentStyle };

}