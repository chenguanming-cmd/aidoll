import { reactive, computed, CSSProperties } from 'vue';

import { IProps } from './P_99_C_2_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = computed((): CSSProperties => ({

    position: 'absolute',

    left: '0px',

    top: '876px',

    width: '440px',

    height: '80px',

    zIndex: 51,

    display: 'flex',

    flexDirection: 'row',

    justifyContent: 'space-around',

    alignItems: 'center',

  }));



  const imageStyle = computed((): CSSProperties => ({

    position: 'absolute',

    left: '0px',

    top: '0px',

    width: '100%',

    height: '100%',

    zIndex: -1,

  }));



  return { componentStyle, imageStyle };

}