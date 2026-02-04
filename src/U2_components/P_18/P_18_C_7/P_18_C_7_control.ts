import { computed } from 'vue';

import { IProps, IFormData } from './P_18_C_7_inside_Obj';



export function useControl(props: IProps, emit: (event: 'submit', ...args: any[]) => void) {

  const isButtonDisabled = computed(() => props.disabled || props.isLoading);



  const handleClick = () => {

    if (!isButtonDisabled.value) {

      // The payload is described in the YAML, but the button itself doesn't

      // own this data. It emits an event to signal the parent to submit.

      // The parent component is responsible for gathering and passing the data.

      // For demonstration, we emit with a null/placeholder payload.

      emit('submit');

    }

  };



  return {

    handleClick,

    isButtonDisabled,

  };

}