import { computed } from 'vue';
import { useBadge } from './P_1_C_10_U7_utils';
import { useUserStore } from './P_1_C_10_U4_store';
import { onNewMessage, onNewAvatarUnlock } from './P_1_C_10_U9_domain';

export function useControl(props: any) {
  const userStore = useUserStore();

  onNewMessage(() => {
    // Logic to set prop 'visible' to true would be in the parent component
    console.log('New message event received.');
  });
  
  onNewAvatarUnlock(() => {
    // Logic to set prop 'visible' to true would be in the parent component
    console.log('New avatar unlock event received.');
  });
  
  const { badgeClasses } = useBadge(props);

  const isHidden = computed(() => !props.visible);

  return {
    isHidden,
    badgeClasses,
  };
}