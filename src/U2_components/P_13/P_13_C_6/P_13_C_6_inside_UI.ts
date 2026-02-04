import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_13_C_6_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    // Note: left, top, and zIndex properties are omitted as this component is

    // expected to be placed within a parent's layout flow (e.g., Flexbox).

    width: '90px',

    height: '90px',

  });



  return { componentStyle };

}