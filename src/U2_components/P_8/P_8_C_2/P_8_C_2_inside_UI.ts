import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_8_C_2_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '-18px',

    top: '-28px',

    width: '190px',

    height: '370px',

    borderRadius: '15px',

    boxShadow: '0px 0px 20px 0px rgba(0,0,0,1)',

    zIndex: 2,

    overflow: 'hidden', // Ensures content respects border-radius

  });



  return { componentStyle };

}