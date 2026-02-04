import { computed } from 'vue';
import { IProps } from './P_14_C_5_inside_Obj';

export function useControl(props: IProps) {
  // This was already correct, but standardized for clarity
  const visible = computed(() => props.messageType === 'system');

  return { visible };
}