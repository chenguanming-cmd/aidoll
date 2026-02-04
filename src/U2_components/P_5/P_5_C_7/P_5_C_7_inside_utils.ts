import { computed, CSSProperties } from 'vue';
import { IProps } from './P_5_C_7_inside_Obj';

export function useImage(props: IProps) {
  const imageStyle = computed((): CSSProperties => ({
    width: '100%',
    height: '100%',
    objectFit: props.fit || 'cover', // Default to 'cover' for background images
  }));

  return {
    imageStyle,
  };
}