import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_17_C_5_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '60px',

    top: '400px',

    width: '81px',

    height: '28px',

    lineHeight: '28px',

    color: 'rgba(210,185,150,1)',

    fontSize: '20px',

    textAlign: 'left',

    fontFamily: 'PingFangSC-regular',

    zIndex: 3,

  });



  return { componentStyle };

}