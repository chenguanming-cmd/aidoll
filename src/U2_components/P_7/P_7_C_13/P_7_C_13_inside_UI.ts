import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_7_C_13_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

  });



  return { componentStyle };

}