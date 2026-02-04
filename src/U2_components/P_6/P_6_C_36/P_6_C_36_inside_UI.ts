import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_6_C_36_inside_Obj';



export function useComponentStyles(props: IProps) {

  const textStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '35px',

    top: '716px',

    width: '29px',

    height: '23px',

    lineHeight: '23px',

    color: 'rgba(255,255,255,1)',

    fontSize: '16px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    zIndex: 0,

  });



  return {

    textStyle,

  };

}