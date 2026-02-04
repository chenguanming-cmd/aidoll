import { ref, computed, watch, CSSProperties } from 'vue';
import { IProps, IEmits } from './P_99_C_14_inside_Obj';

export function useImage(props: IProps, emit: IEmits) {
  const isLoading = ref(true);
  const hasError = ref(false);

  const imageStyle = computed((): CSSProperties => ({
    objectFit: props.fit,
  }));

  const handleLoad = (event: Event) => {
    isLoading.value = false;
    hasError.value = false;
    emit('load', event);
  };

  const handleError = (event: Event) => {
    isLoading.value = false;
    hasError.value = true;
    emit('error', event);
  };

  // Watch the original prop to reset loading state when the source changes
  watch(
    () => props.imageUrl,
    () => {
      isLoading.value = true;
      hasError.value = false;
    }
  );

  return {
    imageStyle,
    isLoading,
    hasError,
    handleLoad,
    handleError,
  };
}