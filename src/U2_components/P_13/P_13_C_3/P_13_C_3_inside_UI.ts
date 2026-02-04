import { computed, CSSProperties } from 'vue';
import { IProps } from './P_13_C_3_inside_Obj';

export function useComponentStyles(props: IProps) {
  // FID_P13_C3_003
  const componentStyle = computed((): CSSProperties => ({
    width: '100%',
    color: props.isRead ? 'rgba(151,151, 151, 1)' : 'rgba(251,95, 202, 1)',
    fontSize: '16px',
    fontFamily: 'PingFangSC-regular',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    marginBottom: '8px',
    // B-273: 未读加粗
    fontWeight: props.isRead ? 'normal' : 'bold',
  }));
  return { componentStyle };
}