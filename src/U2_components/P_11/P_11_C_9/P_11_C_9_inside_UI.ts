import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_11_C_9_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '186px',

    top: '765px',

    width: '160px',

    height: '20px',

    lineHeight: '19px',

    color: 'rgba(244,206,152,1)',

    fontSize: '13px',

    textAlign: 'left',

    fontFamily: 'Ubuntu-bold',

    zIndex: 1,

  });



  return { componentStyle };

}