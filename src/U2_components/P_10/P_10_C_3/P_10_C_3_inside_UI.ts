import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_10_C_3_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '12px',

    top: '118px',

    width: '416px',

    height: '35px',

    lineHeight: '35px', // Adjusted for vertical centering

    borderRadius: '22px',

    backgroundColor: 'rgba(210,185,150,0.1)',

    color: 'rgba(210,185,150,1)',

    fontSize: '16px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    zIndex: 1

  });



  return { componentStyle };

}