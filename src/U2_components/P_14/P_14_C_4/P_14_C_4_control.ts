import { computed } from 'vue';
import { IProps } from './P_14_C_4_inside_Obj';

export function useControl(props: IProps) {
  // Corrected: Check for lowercase 'activity' to match the data
  const visible = computed(() => props.messageType === 'activity');

  return {
    visible,
  };
}