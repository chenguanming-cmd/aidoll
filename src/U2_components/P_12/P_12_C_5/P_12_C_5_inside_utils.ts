import { computed } from 'vue';
import { IProps } from './P_12_C_5_inside_Obj';

export function useAvatarGroups(props: IProps) {
  const systemAvatars = computed(() => props.avatarData?.system || []);
  
  // Added logic to limit reward and store avatars to 10
  const rewardAvatars = computed(() => (props.avatarData?.rewards || []).slice(0, 10));
  const storeAvatars = computed(() => (props.avatarData?.store || []).slice(0, 10));

  // priceComponentData is not used based on the corrected group components
  return {
    systemAvatars,
    rewardAvatars,
    storeAvatars
  };
}