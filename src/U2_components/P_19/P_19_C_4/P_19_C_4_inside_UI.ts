import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_19_C_4_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '113px',

    top: '720px',

    width: '226px',

    height: '22px',

    zIndex: 53,

  });



  return { 

    componentStyle,

  };

}