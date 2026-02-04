import { computed, CSSProperties } from 'vue';
import { IProps } from './P_4_C_10_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = computed((): CSSProperties => ({
    position: 'absolute',
    left: '2px',
    top: '398px',
    width: '282px',
    height: '544px',
	background: 'radial-gradient(50% 50% at 50% 50%, rgba(0,0,0,1) 0%,rgba(0,0,0,0) 100%)',
    zIndex: 5,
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