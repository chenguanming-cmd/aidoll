import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_11_C_7_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '125px',

    top: '173px',

    width: '300px',

    height: '582px',

    zIndex: 2,

    display: 'flex',

    justifyContent: 'center',

    alignItems: 'center',

    pointerEvents: 'none',

  });



  return { componentStyle };

}