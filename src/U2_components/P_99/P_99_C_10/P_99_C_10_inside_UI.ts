import { computed, CSSProperties } from 'vue';
import { IProps } from './P_99_C_10_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = computed((): CSSProperties => {
    const style: CSSProperties = {
      position: 'absolute',
      left: '355px', // Positioned after C9
      top: '14px',
      width: '65px', // A reasonable width
      height: '23px',
      lineHeight: '23px',
      color: props.isSelected ? 'rgba(255,255,255,1)' : 'rgba(100,100,100,1)', // Dynamic color
      fontSize: '16px',
      textAlign: 'center',
      fontFamily: 'PingFangSC-regular',
      zIndex: 51,
      backgroundColor: 'transparent',
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      outline: 'none',
    };

    if (props.disabled) {
      style.cursor = 'not-allowed';
      style.opacity = 0.5;
    }

    return style;
  });

  return { componentStyle };
}