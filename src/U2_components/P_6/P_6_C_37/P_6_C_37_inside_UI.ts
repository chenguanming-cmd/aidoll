import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_6_C_37_inside_Obj';



export function useComponentStyles(props: IProps) {

  const textStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '402px',

    top: '579px',

    width: '23px',

    height: '20px',

    lineHeight: '20px',

    color: 'rgba(255,255,255,1)',

    fontSize: '14px',

    textAlign: 'left',

    fontFamily: 'PingFangSC-regular',

    zIndex: 6,

  });



  return {

    textStyle,

  };

}