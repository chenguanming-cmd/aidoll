import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_13_C_1_inside_Obj';

export function useComponentStyles(props: IProps) {
  // FID_P13_C1_003
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    top: '120px',
    height: '730px',
    width: '100%',
    overflowY: 'auto', // B-271: 垂直滚动
  });
  return { componentStyle };
}