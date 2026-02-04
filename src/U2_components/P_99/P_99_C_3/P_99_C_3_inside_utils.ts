import { computed } from 'vue';

import { IProps } from './P_99_C_3_inside_Obj';



// This util file is based on the CL_9 (Button) library template.

export function useButton(props: IProps) {



  const isDisabled = computed(() => {

    return props.disabled || false;

  });

  

  // Example of how other library props could be handled if needed

  // const buttonType = computed(() => props.type || 'default');



  return {

    isDisabled,

  };

}