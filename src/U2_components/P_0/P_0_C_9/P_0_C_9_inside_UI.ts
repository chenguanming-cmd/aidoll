import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_9_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '175px',

    top: '607px',

    width: '85px',

    height: '20px',

    zIndex: 1,

  });



  return { componentStyle };

}