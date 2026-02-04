import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_15_C_1_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    width: '100%',
    height: '100%',
  });
  return { componentStyle };
}