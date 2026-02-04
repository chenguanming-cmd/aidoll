import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_99_C_17_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '45px',

    top: '205px',

    width: '304px',

    height: '55px',

    lineHeight: '28px',

    borderRadius: '15px',

    backgroundColor: 'rgba(48,48,48,0.34)',

    color: 'rgba(255,255,255,1)',

    fontSize: '20px',

    textAlign: 'center',

    boxShadow: '0px 0px 20px 0px rgba(255,255,255,1)',

    fontFamily: 'PingFangSC-regular',

    zIndex: 51,

  });



  return { componentStyle };

}