import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_7_C_11_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '125px',

    top: '338px',

    width: '90px',

    height: '175px',

    zIndex: 1,

  });



  return { componentStyle };

}