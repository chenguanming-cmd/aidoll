import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_13_C_4_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    width: '248px',
    height: '18px',
    lineHeight: '18px',
    color: 'rgba(150, 150, 150, 1)',
    fontSize: '12px',
    textAlign: 'right',
    fontFamily: 'PingFangSC-regular',
    zIndex: 2,
  });
  return { componentStyle };
}