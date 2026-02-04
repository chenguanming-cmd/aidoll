import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_99_C_13_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '125px',

    top: '38px',

    width: '139px',

    height: '21px',

    lineHeight: '21px',

    color: 'rgba(255,255,255,1)',

    fontSize: '15px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    zIndex: 51,

  });



  return { componentStyle };

}