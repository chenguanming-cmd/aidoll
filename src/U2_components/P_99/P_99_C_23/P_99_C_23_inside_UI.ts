import { computed, CSSProperties } from 'vue';

import { IProps } from './P_99_C_23_inside_Obj';



export function useComponentStyles(props: IProps) {

  const containerStyle = computed((): CSSProperties => ({

    width: '50px',

    height: '70px', // Adjusted height for a reasonable image aspect ratio

    borderRadius: '15px',

    // backgroundColor: 'rgba(18,17,21,0.8)',

    // boxShadow: '0px 0px 20px 0px rgba(255,87,202,0.5)',

    zIndex: 51,

    overflow: 'hidden',

  }));



  const imageStyle = computed((): CSSProperties => ({

    width: '100%',

    height: '100%',

    objectFit: props.fit || 'cover',

    borderRadius: '15px',

  }));



  return { containerStyle, imageStyle };

}