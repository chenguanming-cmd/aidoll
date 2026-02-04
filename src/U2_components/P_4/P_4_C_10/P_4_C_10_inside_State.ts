import { ref, watch } from 'vue';
import { IProps } from './P_4_C_10_inside_Obj';

export function useInternalState(props: IProps) {
  const isLoading = ref(true);
  const hasError = ref(false);
  const showPreview = ref(false);

  watch(
    () => props.src,
    () => {
      isLoading.value = true;
      hasError.value = false;
    },
    { immediate: true }
  );

  return {
    isLoading,
    hasError,
    showPreview,
  };
}