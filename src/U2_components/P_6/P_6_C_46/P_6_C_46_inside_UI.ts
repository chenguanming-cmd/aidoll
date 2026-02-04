import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_6_C_46_inside_Obj';



export function useComponentStyles(props: IProps) {

  const imageStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '0px',

    top: '0px',

    width: '440px',

    height: '956px',

    zIndex: 1,

    objectFit: 'cover',

  });



  return {

    imageStyle,

  };

}