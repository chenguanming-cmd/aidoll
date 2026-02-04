import { computed, CSSProperties } from 'vue';

import { IProps } from './P_20_C_14_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = computed((): CSSProperties => {

    const staticStyles: CSSProperties = {

      position: 'absolute',

      left: '23px',

      top: '877px',

      width: '82px',

      height: '23px',

      lineHeight: '23px',

      color: 'rgba(255,255,255,1)',

      fontSize: '16px',

      textAlign: 'center',

      fontFamily: 'PingFangSC-regular',

      zIndex: 2,

    };

    

    // Merge static styles with dynamic styles from props

    return { ...staticStyles, ...props.assetConfig?.style };

  });



  return { componentStyle };

}