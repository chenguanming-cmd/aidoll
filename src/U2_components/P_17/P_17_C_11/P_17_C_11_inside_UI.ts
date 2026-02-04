import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_17_C_11_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '140px',
    top: '598px',
    width: '60px',
    height: '21px',
    lineHeight: '21px',
    color: 'rgba(128,128,128,1)',
    fontSize: '15px',
    textAlign: 'left',
    fontFamily: 'PingFangSC-regular',
    zIndex: 3,
  });

  return { componentStyle };
}