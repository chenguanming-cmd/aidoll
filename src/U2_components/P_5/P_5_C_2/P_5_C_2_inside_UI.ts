import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_5_C_2_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '2px',
    top: '517px',
    width: '100%',
    height: '23px',
    zIndex: 4,
  });

  return { componentStyle };
}