import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_99_C_1_inside_Obj';



export function useComponentStyles(props: IProps) {

  const containerStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '0px',

    top: '876px',

    width: '100%',

    height: '80px',

  });

  

  const backgroundImageStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: 0,

    top: 0,

    width: '100%',

    height: '100%',

    zIndex: 50,

  });



  const childrenContainerStyle = reactive<CSSProperties>({

    position: 'relative',

    width: '100%',

    height: '100%',

    display: 'flex',

    flexDirection: props.direction === 'vertical' ? 'column' : 'row',

    justifyContent: 'space-around',

    alignItems: 'center',

    zIndex: 51,

  });



  return { containerStyle, backgroundImageStyle, childrenContainerStyle };

}