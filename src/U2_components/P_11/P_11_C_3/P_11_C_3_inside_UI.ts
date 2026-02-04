import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_11_C_3_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    width: '100%',

    height: '100%',

  });



  return { componentStyle };

}