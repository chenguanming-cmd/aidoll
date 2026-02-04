import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_17_C_19_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '44px',

    top: '490px',

    width: '305px',

    height: '55px',

    backgroundColor: 'rgba(0,0,0,0.34)',
	
	color: 'rgba(255,255,255,1)',

    border: '1px solid rgba(187,187,187,1)',
	
    boxShadow: '0px 0px 20px 0px rgba(255,255,255,0.5)',

	  borderRadius: '15px',

    zIndex: 5,

    cursor: 'pointer',

    display: 'flex',

    alignItems: 'center',

    justifyContent: 'center',

    padding: 0,

  });



  return { componentStyle };

}