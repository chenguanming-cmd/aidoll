import { computed, ref, watch } from 'vue';
import { useAssets } from './P_12_C_1_U6_assets';

export function useControl(props: any, emit: any) {
  const { getImagePath } = useAssets();
  const hasLoadError = ref(false);

  // [FID_P12_C1_002] Compute final image source
  const finalSrc = computed(() => {
    if (!props.src) return '';
    return getImagePath(props.src);
  });

  const handleError = () => {
    hasLoadError.value = true;
  };

  const handleClick = () => {
    emit('click');
  };

  // Reset error state if src prop changes
  watch(() => props.src, () => {
    hasLoadError.value = false;
  });

  return {
    finalSrc,
    hasLoadError,
    handleError,
    handleClick
  };
}