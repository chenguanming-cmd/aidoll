import { computed, CSSProperties } from 'vue';

import { IProps } from './P_99_C_25_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = computed((): CSSProperties => ({

    width: '140px',

    height: '45px',

    lineHeight: '45px',

    borderRadius: '15px',

    backgroundColor: 'rgba(59,11,47,0.34)',

    color: 'rgba(255,255,255,1)',

    fontSize: '16px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-bold',

    boxShadow: '0px 0px 20px 0px rgba(251,95,202,1)',

    zIndex: 52,

    border: 'none',

    cursor: 'pointer',

  }));



  return { componentStyle };

}