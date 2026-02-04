import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_11_C_8_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '125px',

    top: '762px',

    width: '53px',

    height: '26px',

    lineHeight: '25px',

    color: 'rgba(154,154,154,1)',

    fontSize: '18px',

    textAlign: 'left',

    fontFamily: 'Ubuntu-bold',

    zIndex: 1,

  });



  return { componentStyle };

}