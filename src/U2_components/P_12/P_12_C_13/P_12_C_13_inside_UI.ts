import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_12_C_13_inside_Obj';

export function useComponentStyles(props: IProps) {
  const valueTextStyle = reactive<CSSProperties>({
    fontFamily: 'PingFangSC-regular',
    fontSize: '14px',
    color: 'rgba(255,255,255,1)',
    lineHeight: '20px',
    textAlign: 'center',
  });
  return { valueTextStyle };
}