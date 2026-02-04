import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_17_C_4_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '158px',

    top: '350px',

    width: '102px',

    height: '51px',

    lineHeight: '50px',

    color: 'rgba(210,185,150,1)',

    fontSize: '15px',

    textAlign: 'left',

    fontFamily: 'PingFangSC-regular',

    zIndex: 3,

  });



  return { componentStyle };

}