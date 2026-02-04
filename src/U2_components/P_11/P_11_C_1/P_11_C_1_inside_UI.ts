import { reactive, computed, CSSProperties } from 'vue';

import { IProps } from './P_11_C_1_inside_Obj';



export function useComponentStyles(props: IProps) {

  const containerStyle = reactive<CSSProperties>({

    position: 'absolute',

    // Assuming a default position as none is provided

    left: '0px',

    top: '0px',

    width: '80px', 

    height: '100vh',

    overflow: 'hidden',

    backgroundColor: 'rgba(0, 0, 0, 0.1)',

  });

  

  const viewStyle = reactive<CSSProperties>({

    display: 'flex',

    flexDirection: 'column',

    alignItems: 'center',

    gap: '20px',

    padding: '20px 0',

  });



  return { containerStyle, viewStyle };

}