import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_17_C_14_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '25px',

    top: '780px',

    width: '391px',
	
    height: '55px',

    lineHeight: '50px',

    borderRadius: '15px',

    background: 'linear-gradient(180deg, rgba(244,206,152,0.54) 0%,rgba(244,206,152,0) 100%)',

    color: 'rgba(255,255,255,1)',

    fontSize: '22px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    zIndex: 3,

  });



  return { componentStyle };

}