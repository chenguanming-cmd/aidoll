import { computed, CSSProperties } from 'vue';
import { IProps } from './P_4_C_13_inside_Obj';

// Implementation for CL_29 Icon library component
export function useIcon(props: IProps) {
  const iconStyle = computed((): CSSProperties => {
    const styles: CSSProperties = {};
    if (props.size) {
      styles.fontSize = typeof props.size === 'number' ? `${props.size}px` : props.size;
    }
    if (props.color) {
      styles.color = props.color;
    }
    return styles;
  });

  return {
    iconStyle,
  };
}