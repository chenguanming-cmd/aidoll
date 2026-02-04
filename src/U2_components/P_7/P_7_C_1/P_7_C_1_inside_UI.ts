import { computed, CSSProperties } from 'vue';
import { IProps } from './P_7_C_1_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = computed((): CSSProperties => ({
    width: props.width ? `${props.width}px` : '100%',
    // MODIFIED: Uses 'containerHeight' instead of 'height'.
    height: props.containerHeight ? `${props.containerHeight}px` : '100%',
    maxHeight: props.maxHeight ? `${props.maxHeight}px` : undefined,
    position: 'relative',
    overflow: 'hidden',
  }));

  const wrapStyle = computed((): CSSProperties => ({
    height: '100%',
    overflow: 'auto',
  }));
  
  // ... other styles
  
  return { containerStyle, wrapStyle };
}