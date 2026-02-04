import { computed, type CSSProperties } from 'vue';
import { IProps } from './P_6_C_21_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = computed<CSSProperties>(() => ({
    position: 'absolute',
    left: '370px',
    top: '-70px',
    width: '70px',
    height: '70px',
    zIndex: 4, // 确保在遮罩层之上
    cursor: props.disabled ? 'not-allowed' : 'pointer',
    opacity: props.disabled ? 0.5 : 1,
    transition: 'opacity 0.2s ease',
    userSelect: 'none',
    WebkitTapHighlightColor: 'transparent',
  }));

  return { containerStyle };
}
