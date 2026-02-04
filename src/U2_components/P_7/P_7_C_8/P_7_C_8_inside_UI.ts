import { computed, CSSProperties } from 'vue';

import { IProps } from './P_7_C_8_inside_Obj';



export function useComponentStyles(props: IProps) {

  const containerStyle = computed((): CSSProperties => ({

    position: 'absolute',

    left: '125px',

    top: '173px',

    width: '300px',

    height: '152px',

    zIndex: 1,

  }));



  const imageStyle = computed((): CSSProperties => ({

    width: '100%',

    height: '100%',

    objectFit: props.fit || 'cover',

  }));



  return { containerStyle, imageStyle };

}