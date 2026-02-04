import { computed } from 'vue';

import { IProps } from './P_99_C_26_inside_Obj';



export function useButtonLogic(props: IProps) {

  const buttonDisplayText = computed(() => {

    return props.text || 'Cancel';

  });



  return {

    buttonDisplayText,

  };

}