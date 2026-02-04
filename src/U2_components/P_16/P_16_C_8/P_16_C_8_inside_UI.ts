import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_16_C_8_inside_Obj';

export function useElementStyles(props: IProps) {
  const elementStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '3px',
    top: '100px',
    width: '120px',
    height: '120px',
    zIndex: 2,
  });

  return { elementStyle };
}
