import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_8_C_8_inside_Obj';



export function useComponentStyles(props: IProps) {

  // As this component is a child of a layout component (Space),

  // it does not control its own position.

  const componentStyle = reactive<CSSProperties>({});



  return { componentStyle };

}