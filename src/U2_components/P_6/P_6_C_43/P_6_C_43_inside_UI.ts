import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_6_C_43_inside_Obj';



export function useComponentStyles(props: IProps) {

  const containerStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '-1px',

    top: '644px',

    width: '441px',

    height: '312px',

    borderRadius: '30px 30px 0px 0px',

    background: 'linear-gradient(180deg, rgba(125,125,125,0.5) 0%,rgba(32,32,32,1) 100%)',

    boxShadow: '0px 0px 20px 0px rgba(0,0,0,1)',

    zIndex: 4,

  });



  return {

    containerStyle,

  };

}