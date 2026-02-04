import { computed } from 'vue';
import { useBadge } from './P_1_C_3_U7_utils';
import { useUserStore } from './P_1_C_3_U4_store';

export function useControl(props: any) {
  const userStore = useUserStore();
  const { badgeClasses } = useBadge(props);

  const isHidden = computed(() => !props.visible);

  const hasNotifications = computed(() => {
    return userStore.state.notifications?.count > 0;
  });

  return {
    isHidden,
    hasNotifications,
    badgeClasses,
  };
}