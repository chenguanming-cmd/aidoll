import { ref, computed } from 'vue';
import { IProps } from './P_10_C_15_inside_Obj';

export function useImage(props: IProps) {
  const hasError = ref(false);
  const handleError = () => {
    hasError.value = true;
  };
  
  const transparentPixel = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

  const imageSource = computed(() => {
    return hasError.value || !props.src ? transparentPixel : props.src;
  });

  return { imageSource, handleError };
}