import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_11_C_6_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '141px',

    top: '720px',

    width: '50px',

    height: '22px',

    zIndex: 3,

  });



  return { componentStyle };

}