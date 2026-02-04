import { computed, watch, ref } from 'vue';
import { useUserStore } from '@/U4_stores/user'; // Correct import path
import { useAssets } from './P_1_C_9_U6_assets';
import { useAvatar } from './P_1_C_9_U7_utils';

export function useControl(props: any, emit: any) {
  const userStore = useUserStore();
  const { getImagePath } = useAssets();
  const hasLoadError = ref(false);

  // [FID_P1_C9_001] Reactive avatar URL from the shared store
  // Defaults to the prop (User_01.png) if the store is empty
  const finalSrc = computed(() => {
    return userStore.profile?.avatarUrl || props.src;
  });

  const imageUrl = computed(() => {
    return getImagePath(finalSrc.value);
  });

  // Watch for prop changes to reset error state
  watch(() => props.src, () => (hasLoadError.value = false));

  function handleError(e: Event) {
    hasLoadError.value = true;
    emit('error', e);
  }

  const { avatarClass, sizeStyle, fitStyle } = useAvatar(props);

  return {
    imageUrl,
    hasLoadError,
    avatarClass,
    sizeStyle,
    fitStyle,
    handleError,
  };
}