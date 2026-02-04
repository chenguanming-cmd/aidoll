import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_14_C_3_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',
    right: '30px',
    top: '70px',
    textAlign: 'right',
    width: '248px',
    color: 'rgba(151,151,151,1)',
    height: '23px',
    zIndex: 2,

  });



  return { componentStyle };

}