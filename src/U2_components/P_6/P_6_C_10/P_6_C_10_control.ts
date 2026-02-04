import { computed } from 'vue';
import { IProps } from './P_6_C_10_inside_Obj';

export function useControl(props: IProps, emit: any) {
  const displayValue = computed(() => {
    // Behavior B-064: DISPLAY the numerical value of the current gift value percentage.
    return `${props.value}%`;
  });

  return {
    displayValue,
  };
}