import { computed } from 'vue';
import { useContainer } from './P_1_C_1_U7_utils';
import { useUserStore } from './P_1_C_1_U4_store';

export function useControl(props: any, emit: any) {
  const { containerClasses } = useContainer(props);
  const userStore = useUserStore();

  const showHint = computed(() => {
    return userStore.state.notifications?.count > 0;
  });

  const handleMenuClick = () => {
    emit('onMenuClick');
  };
  
  return {
    containerClasses,
    showHint,
    handleMenuClick,
  };
}
