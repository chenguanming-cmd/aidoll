import { computed } from 'vue';

import { IProps } from './P_99_C_22_inside_Obj';



export function useTextLogic(props: IProps) {

  const tag = computed(() => 'p');



  return {

    tag,

  };

}