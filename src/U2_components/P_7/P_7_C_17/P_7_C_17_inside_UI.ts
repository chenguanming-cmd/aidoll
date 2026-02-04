import { computed, reactive, CSSProperties } from 'vue';
import { IProps } from './P_7_C_17_inside_Obj';
export function useComponentStyles(props: IProps) {
  // Positioned relative to the parent card (P_7_C_16)
  const containerStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '0',
    top: '0',
    width: '100%',
    height: '100%',
    zIndex: 1,
  });
  const imageStyle = computed((): CSSProperties => ({
    width: '100%',
    height: '100%',
    objectFit: props.fit || 'cover',
  }));
  return { containerStyle, imageStyle };
}