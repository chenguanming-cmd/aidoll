import { computed } from 'vue';
import { IProps } from './P_6_C_6_inside_Obj';

export function useControl(props: IProps, emit: any) {
  const displayValue = computed(() => {
    return props.value;
  });

  return {
    displayValue,
  };
}