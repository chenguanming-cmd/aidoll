import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_8_C_4_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '261px',

    top: '35px',
    color:'rgba(251,95,202,1)',
    width: '100px',

    height: '23px',

    zIndex: 2,

  });



  return { componentStyle };

}