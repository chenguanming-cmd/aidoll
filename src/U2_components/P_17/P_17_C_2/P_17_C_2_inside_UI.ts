import { computed, CSSProperties } from 'vue';
import { IProps } from './P_17_C_2_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = computed((): CSSProperties => ({
    position: 'absolute',
    left: '25px',
    top: '328px',
    width: '390px',
    height: '183px',
    lineHeight: '28px',
    borderRadius: '15px 0px 15px 0px',
    backgroundColor: 'rgba(59,23,11,0.34)',
    color: 'rgba(255,255,255,1)',
    fontSize: '20px',
    textAlign: 'center',
    boxShadow: '0px 0px 20px 0px rgba(210,185,150,1)',
    fontFamily: 'PingFangSC-regular',
    zIndex: 2,
    border: props.isSelected ? '2px solid rgba(244,206,152,1)' : '1px solid transparent',
    boxSizing: 'border-box',
  }));

  return { componentStyle };
}