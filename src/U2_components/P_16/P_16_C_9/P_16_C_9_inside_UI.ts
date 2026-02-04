import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_16_C_9_inside_Obj';



export function useElementStyles(props: IProps) {

  const elementStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '0px',

    top: '0px',

    width: '451px',

    height: '876px',

    zIndex: 1,

  });



  return { elementStyle };

}