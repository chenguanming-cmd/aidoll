import { computed } from 'vue';
import { ITextProps } from './P_3_C_46_inside_Obj';

export function useText(props: ITextProps) {
  const tag = computed(() => props.tag || 'div');
  return {
    tag,
  };
}