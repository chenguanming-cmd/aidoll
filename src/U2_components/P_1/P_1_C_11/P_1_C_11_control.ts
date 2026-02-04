import { computed } from 'vue';
import { useText } from './P_1_C_11_U7_utils';

export function useControl(props: any) {
  const { textClasses } = useText(props);

  return {
    textClasses,
  };
}