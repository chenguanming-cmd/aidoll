import { computed, CSSProperties } from 'vue';

import { IProps } from './P_99_C_22_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = computed((): CSSProperties => ({

    width: 'auto',

    height: '21px',

    lineHeight: '21px',

    color: 'rgba(244,206,152,1)',

    fontSize: '15px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    zIndex: 51,

  }));



  return { componentStyle };

}