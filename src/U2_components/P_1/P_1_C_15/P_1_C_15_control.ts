import { computed } from 'vue';
import { useBadge } from './P_1_C_15_U7_utils';
import { useUserStore } from './P_1_C_15_U4_store';

export function useControl(props: any) {
  const { badgeClasses } = useBadge(props);

  return {
    badgeClasses,
  };
}