import { computed } from 'vue';
import { useContainer } from './P_1_C_18_U7_utils';
import { useUserStore } from './P_1_C_18_U4_store';

export function useControl(props: any) {
  const { containerClasses } = useContainer(props);
  const userStore = useUserStore();

  const showHint = computed(() => {
    return userStore.state.notifications?.hasNewActivity;
  });

  return {
    containerClasses,
    showHint,
  };
}