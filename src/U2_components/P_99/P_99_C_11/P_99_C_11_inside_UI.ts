import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_99_C_11_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '25px',

    top: '328px',

    width: '390px',

    height: '300px',

    borderRadius: '15px',

    backgroundColor: 'rgba(18,17,21,0.8)',

    boxShadow: '0px 0px 20px 0px rgba(255,87,202,0.5)',

    zIndex: 50,

  });



  return { componentStyle };

}