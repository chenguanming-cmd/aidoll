import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_99_C_15_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '220px',

    top: '110px',

    width: '55px',

    height: '28px',

    lineHeight: '28px',

    color: 'rgba(251,95,202,1)',

    fontSize: '20px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    zIndex: 50,

  });



  return { componentStyle };

}