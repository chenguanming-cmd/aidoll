import { computed, CSSProperties } from 'vue';
import { IProps } from './P_4_C_3_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = computed((): CSSProperties => ({
    position: 'absolute',
    left: '-2px',
    top: '235px',
    width: '363px',
    height: '704px',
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
