import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_5_C_6_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '45px',
    top: '757px', //
    width: '350px',
    height: '66px',
    zIndex: 4,
  });

  return { componentStyle };
}