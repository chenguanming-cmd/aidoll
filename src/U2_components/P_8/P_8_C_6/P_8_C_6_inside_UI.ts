import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_8_C_6_inside_Obj';



export function useComponentStyles(props: IProps) {

  const containerStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '300px',

    top: '255px',

    zIndex: 2,

  });

  

  const iconStyle = reactive<CSSProperties>({

    width: '25px',

    height: '25px',

    display: 'block',

  });



  return { containerStyle, iconStyle };

}