import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_17_C_13_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '240px',
    top: '710px',
    width: '100%',
    height: '28px',
    lineHeight: '28px',
    color: 'rgba(128,128,128,1)',
    fontSize: '16px',
    textAlign: 'left',
    fontFamily: 'PingFangSC-regular',
    zIndex: 3,
  });

  return { componentStyle };
}