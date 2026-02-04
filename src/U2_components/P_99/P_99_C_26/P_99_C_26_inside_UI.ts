import { computed, CSSProperties } from 'vue';

import { IProps } from './P_99_C_26_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = computed((): CSSProperties => ({

    width: '140px',

    height: '45px',

    lineHeight: '45px',

    borderRadius: '15px',

    backgroundColor: 'rgba(255, 255, 255, 0.1)',

    color: 'rgba(255,255,255,0.8)',

    fontSize: '16px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    zIndex: 52,

    border: '1px solid rgba(255, 255, 255, 0.2)',

    cursor: 'pointer',

  }));



  return { componentStyle };

}