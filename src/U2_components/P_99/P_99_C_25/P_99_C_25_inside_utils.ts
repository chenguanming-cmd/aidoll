import { computed } from 'vue';

import { IProps } from './P_99_C_25_inside_Obj';



export function useButtonLogic(props: IProps) {

  const buttonDisplayText = computed(() => {

    return props.text || 'Buy';

  });



  return {

    buttonDisplayText,

  };

}