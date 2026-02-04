import { computed } from 'vue';

import { IProps } from './P_10_C_14_inside_Obj';



export function useText(props: IProps) {

  const displayText = computed(() => props.name);

  return { displayText };

}