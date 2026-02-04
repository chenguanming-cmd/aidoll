import { computed, CSSProperties } from 'vue';
import { IProps } from './P_4_C_7_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = computed((): CSSProperties => ({
    position: 'absolute',
    left: '-8px',
    top: '60px',
    width: '443px',
    height: '859px',
    zIndex: 4,
    overflow: 'hidden',
    cursor: props.previewSrcList && props.previewSrcList.length > 0 ? 'pointer' : 'default',
  }));

  const imageStyle = computed((): CSSProperties => ({
    width: '100%',
    height: '100%',
    objectFit: props.fit,
  }));

  return {
    containerStyle,
    imageStyle,
  };
}