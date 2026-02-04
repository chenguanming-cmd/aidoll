import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_8_C_15_inside_Obj';



export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    width: '66px',
    height: '64px',
    cursor: 'pointer',
  });
  return { componentStyle };
}