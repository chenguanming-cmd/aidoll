import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_17_C_10_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '58px',
    top: '576px',
    width: '102px',
    height: '51px',
    lineHeight: '50px',
    color: 'rgba(128,128,128,1)',
    fontSize: '36px',
    textAlign: 'left',
    fontFamily: 'PingFangSC-regular',
    zIndex: 3,
  });

  return { componentStyle };
}