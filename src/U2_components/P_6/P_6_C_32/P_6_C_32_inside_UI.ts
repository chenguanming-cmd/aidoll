import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_6_C_32_inside_Obj';



export function useComponentStyles(props: IProps) {

  const panelStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '0px',

    bottom: '0px',

    width: '440px',

    height: '380px',

    borderRadius: '15px 15px 0px 0px',

    background: 'linear-gradient(180deg, rgba(104,41,88,0.8) 0%,rgba(25,12,42,1) 100%)',

    boxShadow: '0px 0px 20px 0px rgba(0,0,0,1)',

    zIndex: 10,

  });



  const sendButtonStyle = reactive<CSSProperties>({

    position: 'absolute',

    right: '30px',

    bottom: '15px',
	
    width: '100px',

    height: '45px',

    lineHeight: '45px',

    borderRadius: '15px',

    background: 'linear-gradient(180deg, rgba(251,95,202,1) 0%,rgba(0,0,0,0.6) 100%)',

    color: 'rgba(255,255,255,1)',

    fontSize: '20px',
	
    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    zIndex: 5, // Higher than panel's zIndex to be on top

    border: 'none',

    cursor: 'pointer',

  });





  return {

    panelStyle,

    sendButtonStyle,

  };

}