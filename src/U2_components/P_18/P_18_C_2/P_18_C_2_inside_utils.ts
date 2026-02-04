import { computed, CSSProperties } from 'vue';

import { IProps } from './P_18_C_2_inside_Obj';



export function useComponentStyles(props: IProps) {

  const wrapperStyle = computed((): CSSProperties => ({

    position: 'absolute',

    left: '20px',

    top: '155px',

    width: '350px',

    height: '40px',

    zIndex: 51,

  }));



  const inputStyle = computed((): CSSProperties => ({

    width: '100%',

    height: '100%',

    lineHeight: '20px',

    borderRadius: '3px',

    backgroundColor: 'rgba(255,255,255,0)',

    color: 'rgba(135,135,135,1)',

    fontSize: '14px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    border: '1px solid rgba(212,212,212,1)',

    boxSizing: 'border-box',

  }));

  

  return { wrapperStyle, inputStyle };

}



export function useComponentConfig(props: IProps) {

    const placeholder = computed(() => '* Enter Order problem description');

    return { placeholder };

}