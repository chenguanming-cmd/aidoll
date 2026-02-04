import { computed } from 'vue';
import { ITextProps } from './P_3_C_39_inside_Obj';

export function useText(props: ITextProps) {
  const tag = computed(() => props.tag || 'span');

  return {
    tag,
  };
}