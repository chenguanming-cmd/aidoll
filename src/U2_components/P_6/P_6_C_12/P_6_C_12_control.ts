import { computed } from 'vue';
import type { IProps } from './P_6_C_12_inside_Obj';

export function useControl(props: IProps) {
  const messages = computed(() => props.messages);
  return { messages };
}
