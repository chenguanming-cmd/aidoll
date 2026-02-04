import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_7_C_9_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '145px',

    top: '297px',

    width: '261px',

    height: '20px',

    lineHeight: '20px',

    borderRadius: '10px',

    backgroundColor: 'rgba(0,0,0,0.5)',

    color: 'rgba(251,95,202,1)',

    fontSize: '14px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    zIndex: 2,

    boxSizing: 'border-box',

    overflow: 'hidden', // Base overflow for truncation

  });



  return { componentStyle };

}