import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_11_C_4_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '125px',
    borderRadius: '15px',
    top: '173px',

    width: '300px',

    height: '582px',

    zIndex: 1,

    overflow: 'hidden',

  });



  return { componentStyle };

}