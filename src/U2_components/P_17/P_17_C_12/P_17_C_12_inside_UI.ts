import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_17_C_12_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '58px',
    top: '636px',
    width: '81px',
    height: '28px',
    lineHeight: '28px',
    color: 'rgba(128,128,128,1)',
    fontSize: '20px',
    textAlign: 'left',
    fontFamily: 'PingFangSC-regular',
    zIndex: 3,
  });

  return { componentStyle };
}