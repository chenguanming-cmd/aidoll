import { computed } from 'vue';
import { IProps } from './P_3_C_20_inside_Obj';

export function useControl(props: IProps) {
  const progress = computed(() => props.progress);
  return {
    progress,
  };
}