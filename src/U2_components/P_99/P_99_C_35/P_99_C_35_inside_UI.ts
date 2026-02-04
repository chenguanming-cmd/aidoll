import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_99_C_35_inside_Obj';



export function useComponentStyles() {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '30px',

    top: '120px',

    width: '49px',

    height: '21px',

    lineHeight: '21px',

    color: 'rgba(255,255,255,1)',

    fontSize: '15px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    zIndex: 53,

  });



  return { componentStyle };

}