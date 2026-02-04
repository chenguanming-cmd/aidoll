import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_11_C_10_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '125px',

    top: '814px',

    width: '299px',

    height: '42px',

    zIndex: 1,

  });



  return { componentStyle };

}