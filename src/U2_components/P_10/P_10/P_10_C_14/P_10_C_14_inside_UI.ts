import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_10_C_14_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '125px',

    top: '314px',

    width: '90px',

    height: '20px',

    lineHeight: '19px',

    backgroundColor: 'rgba(0,0,0,0.5)',

    color: 'rgba(251,95,202,1)',

    fontSize: '13px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    zIndex: 2,

    display: 'flex',

    alignItems: 'center',

    justifyContent: 'center',

    overflow: 'hidden',

    textOverflow: 'ellipsis',

    whiteSpace: 'nowrap',

    padding: '0 4px',

  });



  return { componentStyle };

}