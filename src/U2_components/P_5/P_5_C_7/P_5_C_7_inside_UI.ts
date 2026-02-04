import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_5_C_7_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '0px',
    top: '0px',
    width: '440px',
    height: '956px',
    zIndex: 2,
  });

  return { componentStyle };
}