import { ref, computed } from 'vue';
import { IProps } from './P_10_C_11_inside_Obj';

export function useImage(props: IProps) {
  const hasError = ref(false);
  const handleError = () => {
    hasError.value = true;
  };

  // This is a 1x1 transparent GIF. When used as a src, it makes the image content invisible,
  // allowing the CSS background-color to be seen.
  const transparentPixel = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

  const imageSource = computed(() => {
    return hasError.value || !props.src ? transparentPixel : props.src;
  });

  return { imageSource, handleError };
}