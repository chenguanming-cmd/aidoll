import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_9_C_10_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '0',

    top: '0',

    width: '100%',

    height: '100%',

    zIndex: 1,

    overflow: 'hidden', 

  });



  return { componentStyle };

}