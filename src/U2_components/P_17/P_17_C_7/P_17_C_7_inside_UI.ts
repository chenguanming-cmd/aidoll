import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_17_C_7_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '189px',

    top: '328px',

    width: '207px',

    height: '183px',

    zIndex: 5,

  });



  return { componentStyle };

}