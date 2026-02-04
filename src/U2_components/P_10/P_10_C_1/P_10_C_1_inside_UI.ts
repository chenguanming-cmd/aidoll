import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_10_C_1_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '12px',

    top: '118px',

    width: '416px',

    height: '35px',

    lineHeight: '23px',

    borderRadius: '22px',

    backgroundColor: 'rgba(210,185,150,0.1)',

    color: 'rgba(210,185,150,1)',

    fontSize: '16px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    zIndex: 1,

    display: 'flex',

    alignItems: 'center',

    justifyContent: 'center',

  });



  return { componentStyle };

}