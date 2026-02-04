import { computed } from 'vue';
import { IProps } from './P_4_C_2_inside_Obj';

export function useCard(props: IProps) {
  const cardClasses = computed(() => [
    'card',
    {
      [`is-${props.shadow}-shadow`]: props.shadow,
    }
  ]);

  return {
    cardClasses,
  };
}