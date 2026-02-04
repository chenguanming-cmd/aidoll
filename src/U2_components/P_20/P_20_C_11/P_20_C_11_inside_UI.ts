import { computed, CSSProperties } from 'vue';

import { IProps } from './P_20_C_11_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = computed((): CSSProperties => {

    const staticStyles: CSSProperties = {

      position: 'absolute',

      left: '0px',

      top: '0px',

      width: '440px',

      height: '956px',

      zIndex: 3,

      backgroundColor: 'rgba(0,0,0,0.1)', // Default for a shape

    };

    

    // Merge static styles with dynamic styles from props

    return { ...staticStyles, ...props.assetConfig?.style };

  });



  return { componentStyle };

}