import { computed } from 'vue';
import { IButtonProps } from './P_3_C_41_inside_Obj';

export function useButton(props: IButtonProps) {
  const tag = computed(() => props.tag || 'button');

  return {
    tag,
  };
}