import { computed } from 'vue';

import { IProps } from './P_99_C_21_inside_Obj';



export function useButtonLogic(props: IProps) {

  const buttonDisplayContent = computed(() => {

    return props.buttonText || 'Upgrade';

  });



  return {

    buttonDisplayContent,

  };

}