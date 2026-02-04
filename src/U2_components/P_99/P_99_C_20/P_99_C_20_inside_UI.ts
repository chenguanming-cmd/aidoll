import { computed, CSSProperties } from 'vue';

import { IProps } from './P_99_C_20_inside_Obj';



export function useComponentStyles(props: IProps) {

  const overlayStyle = computed((): CSSProperties => ({

    position: 'fixed',

    top: 0,

    left: 0,

    width: '100%',

    height: '100%',

    display: 'flex',

    justifyContent: 'center',

    alignItems: 'center',

    zIndex: 49,

  }));



  const dialogStyle = computed((): CSSProperties => ({

    position: 'absolute',

    left: '25px',

    top: '328px',

    width: '390px',

    height: '300px',

    lineHeight: '20px',

    borderRadius: '15px',

    backgroundColor: 'rgba(21,19,17,0.8)',

    color: 'rgba(16,16,16,1)',

    fontSize: '14px',

    textAlign: 'center',

    boxShadow: '0px 0px 20px 0px rgba(244,206,152,1)',

    fontFamily: 'PingFangSC-regular',

    zIndex: 50,

    display: 'flex',

    flexDirection: 'column',

    alignItems: 'center',

    justifyContent: 'space-around',

    padding: '20px',

    boxSizing: 'border-box',

  }));



  return { overlayStyle, dialogStyle };

}