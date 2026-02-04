import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_99_C_14_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '136px',

    top: '105px',

    width: '55px',

    height: '42px',

    zIndex: 51,

  });



  return { componentStyle };

}