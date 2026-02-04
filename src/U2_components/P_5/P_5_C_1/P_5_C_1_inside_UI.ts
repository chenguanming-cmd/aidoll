import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_5_C_1_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '0px',
    top: '408px',
    width: '100%',
    height: '70px',
    // boxShadow: '0px 0px 20px 0px rgba(0,0,0,1)',
    zIndex: 4,
  });

  return { componentStyle };
}