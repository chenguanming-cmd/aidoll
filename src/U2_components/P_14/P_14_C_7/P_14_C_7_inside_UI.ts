import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_14_C_7_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '50px',

    top: '600px',

    width: '304px',

    height: '55px',

    lineHeight: '28px',

    borderRadius: '15px',

    backgroundColor: 'rgba(59,11,47,0.34)',

    color: 'rgba(255,255,255,1)',

    fontSize: '20px',

    textAlign: 'center',

    boxShadow: '0px 0px 20px 0px rgba(251,95,202,1)',

    fontFamily: 'PingFangSC-regular',

    zIndex: 5,

    border: 'none',

    cursor: 'pointer',

  });



  return { componentStyle };

}