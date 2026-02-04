import { computed, CSSProperties } from 'vue';

import { IProps } from './P_18_C_8_inside_Obj';



export function useComponentStyles(props: IProps) {

  const layoutStyle = computed((): CSSProperties => ({

    position: 'absolute',

    left: '355px',

    top: '15px',

    width: '24px',

    height: '24px',

    zIndex: 51,

    cursor: 'pointer',

  }));



  return { layoutStyle };

}