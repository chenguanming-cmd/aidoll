import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_99_C_16_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '25px',

    top: '328px',

    width: '390px',

    height: '300px',

    borderRadius: '15px',

    backgroundColor: 'rgba(18,17,21,0.8)',

    boxShadow: '0px 0px 20px 0px rgba(255,255,255,1)',

    zIndex: 51,

  });



  return { componentStyle };

}