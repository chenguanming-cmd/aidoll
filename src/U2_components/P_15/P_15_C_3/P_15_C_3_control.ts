import { computed } from 'vue';
import { IProps } from './P_15_C_3_inside_Obj';

export function useControl(props: IProps) {
  // [FID_P15_C3_002] Logic: Formatted Amount with +/-
  const formattedAmount = computed(() => {
    if (Number(props.amount) > 0) {
      return `+${props.amount}`;
    }
    return String(props.amount);
  });
  return { formattedAmount };
}