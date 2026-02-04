import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_19_C_6_inside_Obj';



export function useComponentStyles(props: IProps) {
const layoutStyle = reactive<CSSProperties>({
  position: 'absolute',
  right: '20px', 
  top: '800px', 
  width: '30px',
  height: '30px',
  zIndex: 51, 
});



  return { 

    layoutStyle,

  };

}