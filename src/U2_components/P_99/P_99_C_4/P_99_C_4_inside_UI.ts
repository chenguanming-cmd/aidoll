import { computed, CSSProperties } from 'vue';
import { IProps } from './P_99_C_4_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = computed((): CSSProperties => ({

    position: 'absolute',

    left: '125px',

    top: '10px',

    width: '36px',

    height: '23px',

    lineHeight: '23px',

    color: props.isSelected ? 'rgba(255,255,255,1)' : 'rgba(100,100,100,1)', // Dynamic color
    fontSize: '16px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-regular',
    zIndex: 51,
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
  }));

  return { componentStyle };
}