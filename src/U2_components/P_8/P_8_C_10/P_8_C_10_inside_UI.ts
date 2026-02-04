import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_8_C_10_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '24px',

    top: '496px',

    width: '300px',

    height: '55px',

    lineHeight: '55px',

    borderRadius: '15px',

    background: 'linear-gradient(180deg, rgba(251,95,202,0.8) 0%, rgba(105,0,72,0.5) 100%)',

    color: 'rgba(255,255,255,1)',

    fontSize: '22px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-bold',

    zIndex: 3,

    border: 'none',

    cursor: 'pointer',

  });

  

  const textContent = 'Chat with her';



  return { componentStyle, textContent };

}