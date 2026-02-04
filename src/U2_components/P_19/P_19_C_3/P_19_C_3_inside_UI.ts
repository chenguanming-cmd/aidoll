import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_19_C_3_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '-130px',

    top: '-350px',

    width: '261px',

    height: '445px',

    borderRadius: '22px',

    backgroundColor: 'rgba(229,229,229,1)',

    boxShadow: '0px 0px 15px 0px rgba(255,87,202,0.5)',

    zIndex: 52,

    overflow: 'hidden',

    cursor: 'pointer',

  });



  return { 

    componentStyle,

  };

}