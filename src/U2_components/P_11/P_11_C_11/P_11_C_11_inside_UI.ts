import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_11_C_11_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '12px',

    top: '118px',

    width: '416px',

    height: '35px',

    borderRadius: '22px',

    backgroundColor: 'rgba(210,185,150,0.1)',

    zIndex: 1,

  });



  return { componentStyle };

}