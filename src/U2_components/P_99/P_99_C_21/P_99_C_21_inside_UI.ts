import { computed, CSSProperties } from 'vue';

import { IProps } from './P_99_C_21_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = computed((): CSSProperties => ({

    width: '304px',

    height: '55px',

    lineHeight: '55px',

    borderRadius: '15px',

    backgroundColor: 'rgba(21,19,17,0.34)',

    color: 'rgba(244,206,152,1)',

    fontSize: '20px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    boxShadow: '0px 0px 20px 0px rgba(244,206,152,1)',

    zIndex: 51,

    border: 'none',

    cursor: 'pointer',

  }));



  return { componentStyle };

}