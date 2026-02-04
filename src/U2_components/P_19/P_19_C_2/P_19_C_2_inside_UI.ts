import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_19_C_2_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '70px',

    top: '125px',

    width: '60px',

    height: '60px',

    zIndex: 52,

    display: 'flex',

    alignItems: 'center',

    justifyContent: 'center',

    borderRadius: '10px',
  });



  return { 

    componentStyle,

  };

}