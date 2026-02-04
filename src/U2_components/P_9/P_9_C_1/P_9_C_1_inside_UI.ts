import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_9_C_1_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '42px',

    top: '203px',

    width: '32px',

    height: '20px',

    zIndex: 2,

    cursor: 'pointer',

    display: 'flex',

    alignItems: 'center',

    justifyContent: 'center'

  });



  return { componentStyle };

}